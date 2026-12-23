#!/usr/bin/env bash
# Tries the test build on a running Android TV emulator (or a TV reachable by adb), with key presses only.
# 1. ./gradlew assembleDebug -PdauUrl=http://10.0.2.2:8787/
# 2. bash kiem-tra/may-ao.sh        (it serves kiem-tra/trang-thu itself, on port 8787)
# Installs only the test app (com.bunchuyenthanhly.dautv.thu). Exit code 0: everything passed.
set -u
APP=com.bunchuyenthanhly.dautv.thu; APK=${1:-app/build/outputs/apk/debug/app-debug.apk}; OUT=${OUT:-build/may-ao}; mkdir -p "$OUT"; bad=0
log() { adb logcat -d | grep -o 'DAUTV [^"]*' ; }
ok() { if eval "$2"; then echo "ok    $1"; else echo "FAIL  $1   [on top: $(top_)]"; bad=1; fi; }
top_() { adb shell dumpsys window | grep -m1 -o 'mCurrentFocus=.*' | tr -d '\r'; }
front() { adb shell dumpsys activity activities | grep -E 'mResumedActivity|topResumedActivity' | grep -q "$APP"; }
key() { adb shell input keyevent "$@"; sleep 1; }
start() { adb shell monkey -p $APP -c android.intent.category.LEANBACK_LAUNCHER 1 >/dev/null 2>&1; sleep 8; }
shot() { adb exec-out screencap -p > "$OUT/$1.png"; }

HERE=$(cd "$(dirname "$0")" && pwd)
web_on() { python3 "$HERE/may-chu.py" "$HERE/trang-thu" >/dev/null 2>&1 & WEB=$!; sleep 1; }
web_off() { kill $WEB; wait $WEB 2>/dev/null; }
# the words on the screen that belong to the shell's own panel
says() { for _ in 1 2 3; do adb shell rm -f /sdcard/u.xml; adb shell uiautomator dump /sdcard/u.xml >/dev/null 2>&1; adb shell cat /sdcard/u.xml 2>/dev/null | grep -q '<node' && break; done
  adb shell cat /sdcard/u.xml 2>/dev/null | grep -q "$1"; }
opens() { log | grep -c '^DAUTV open'; }

web_on; trap 'kill $WEB 2>/dev/null' EXIT
adb wait-for-device; adb uninstall $APP >/dev/null 2>&1; adb install -r "$APK" || exit 1
# a TV that has just started may still be putting its own screens in front
for i in $(seq 1 12); do echo "before: $(top_)"; sleep 5; [ $i -ge 4 ] && top_ | grep -qi launcher && break; done
adb logcat -c; start; shot 1-mo
ok 'opens from the TV home screen'           'front'
engine=$(adb shell dumpsys webviewupdate | grep -m1 -o 'version): (.*' | grep -oE ' [0-9]+' | head -1 | tr -d ' ')
echo "web engine ${engine:-unknown}"
if [ "${engine:-999}" -lt 111 ]; then
  ok 'old engine: asks the parents to update'  'says "Tivi cần cập nhật"'; shot 1-cu
  key KEYCODE_DPAD_RIGHT; key KEYCODE_DPAD_CENTER; sleep 6
fi
ok 'page runs inside the shell'              'log | grep -q "open 1 .*shell"'
ok 'sound may start by itself'               'log | grep -q "audio running"'
key KEYCODE_DPAD_LEFT; key KEYCODE_DPAD_RIGHT; key KEYCODE_DPAD_UP; key KEYCODE_DPAD_DOWN; key KEYCODE_DPAD_CENTER
for k in ArrowLeft ArrowRight ArrowUp ArrowDown Enter; do ok "remote key $k" "log | grep -q 'key $k'"; done
key KEYCODE_BACK
ok 'back goes to the page'                   'log | grep -q "key Escape" && front'
key KEYCODE_BACK; shot 2-hoi-nghi
ok 'back at the first screen asks'           'says "Con muốn nghỉ chơi"'
key KEYCODE_DPAD_CENTER
ok 'OK on the question plays on'             'front && ! says "Con muốn nghỉ chơi"'
for i in 1 2 3 4 5 6 7; do key KEYCODE_BACK; done
ok 'many backs do not close the app'         'front'
says "Con muốn nghỉ chơi" || key KEYCODE_BACK
key KEYCODE_DPAD_RIGHT; key KEYCODE_DPAD_CENTER; sleep 1
ok 'the second button leaves'                '! front'
start; key KEYCODE_HOME; sleep 2
ok 'home hides the page'                     'log | tail -1 | grep -q hidden'
adb shell am force-stop $APP; start
ok 'progress kept after leaving and a restart' 'log | grep -q "open 3 "'

adb shell am force-stop $APP; web_off; start; shot 3-khong-tra-loi
ok 'site does not answer: panel, not an error page' 'front && says "Tivi chưa vào được mạng"'
web_on; n=$(opens); key KEYCODE_DPAD_CENTER; sleep 5
ok '"Thử lại" opens the page'                '[ $(opens) -gt $n ]'

adb shell am force-stop $APP; adb shell svc wifi disable; adb shell svc data disable; adb shell cmd connectivity airplane-mode enable; adb root; sleep 3; adb wait-for-device
LINKS=$(adb shell ip -o link show up | grep -oE ' (eth|wlan|radio)[0-9]+' | tr -d ' ' | tr '\n' ' ')
echo "links: $LINKS"; for l in $LINKS; do adb shell ip link set "$l" down; done; sleep 4; adb shell ip route
if adb shell ping -c1 -W2 10.0.2.2 >/dev/null 2>&1; then echo 'NOT CHECKED  real network loss: this emulator keeps its network'; else
  n=$(opens); start; shot 4-mat-mang
  ok 'network off: panel'                    'front && says "Tivi chưa vào được mạng" && [ $(opens) = $n ]'
  for l in $LINKS; do adb shell ip link set "$l" up; done; adb shell cmd connectivity airplane-mode disable; adb shell svc wifi enable; adb shell svc data enable; sleep 25; shot 5-co-mang-lai
  ok 'network back: opens by itself'         '[ $(opens) -gt $n ]'
fi
echo '--- log'; adb logcat -d | grep -E 'DAUTV|ANR in|FATAL|not responding' | cut -c1-160 | tail -40
exit $bad
