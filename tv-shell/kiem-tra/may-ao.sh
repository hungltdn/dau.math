#!/usr/bin/env bash
# Tries the test build on a running Android TV emulator (or a TV reachable by adb), with key presses only.
# 1. python3 -m http.server 8787 --directory kiem-tra/trang-thu &
# 2. ./gradlew assembleDebug -PdauUrl=http://10.0.2.2:8787/
# 3. bash kiem-tra/may-ao.sh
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

adb wait-for-device; adb uninstall $APP >/dev/null 2>&1; adb install -r "$APK" || exit 1
# a TV that has just started may still be putting its own screens in front
for i in $(seq 1 12); do echo "before: $(top_)"; sleep 5; [ $i -ge 4 ] && top_ | grep -qi launcher && break; done
adb logcat -c; start; shot 1-mo
ok 'opens from the TV home screen'           'front'
ok 'page runs inside the shell'              'log | grep -q "open 1 .*shell"'
ok 'sound may start by itself'               'log | grep -q "audio running"'
key KEYCODE_DPAD_LEFT; key KEYCODE_DPAD_RIGHT; key KEYCODE_DPAD_UP; key KEYCODE_DPAD_DOWN; key KEYCODE_DPAD_CENTER
for k in ArrowLeft ArrowRight ArrowUp ArrowDown Enter; do ok "remote key $k" "log | grep -q 'key $k'"; done
key KEYCODE_BACK
ok 'back goes to the page'                   'log | grep -q "key Escape"'
key KEYCODE_BACK; shot 2-hoi-nghi
ok 'back at the first screen asks, stays'    'front'
key KEYCODE_DPAD_CENTER
ok 'OK on the question plays on'             'front'
for i in 1 2 3 4 5 6 7; do key KEYCODE_BACK; done
ok 'many backs do not close the app'         'front'
key KEYCODE_DPAD_CENTER
key KEYCODE_HOME; sleep 2
ok 'home hides the page'                     'log | grep -q hidden'
adb shell am force-stop $APP; start
ok 'progress kept after a restart'           'log | grep -q "open 2 "'
adb shell am force-stop $APP; adb shell svc wifi disable; adb shell svc data disable; sleep 4; start; shot 3-mat-mang
ok 'no network: the app stays with a panel'  'front'
adb shell svc wifi enable; adb shell svc data enable; sleep 15; shot 4-co-mang-lai
ok 'opens by itself when the network is back' 'log | grep -q "open 3 "'
echo '--- log'; adb logcat -d | grep -E 'DAUTV|ANR in|START u0|FATAL|not responding' | cut -c1-200 | tail -60
exit $bad
