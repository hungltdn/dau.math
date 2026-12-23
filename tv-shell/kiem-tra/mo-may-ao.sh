#!/usr/bin/env bash
# Starts an Android TV emulator on a machine that has Google's tools. Never answers a licence question: it fails instead.
set -eu
if [ -n "${AGAIN:-}" ]; then "$ANDROID_HOME/platform-tools/adb" shell sync; sleep 3; "$ANDROID_HOME/platform-tools/adb" emu kill; sleep 12; fi
S=$(ls -d $ANDROID_HOME/cmdline-tools/*/bin | tail -1); mkdir -p "$ANDROID_AVD_HOME"
if [ -z "${AGAIN:-}" ]; then      # AGAIN=1: the same TV, switched off and on
$S/sdkmanager emulator "$IMG" < /dev/null | grep -v '%' | tail -5 || true
test -d "$ANDROID_HOME/$(echo "$IMG" | tr ';' '/')" || { echo 'the TV image is not here (licence?)'; exit 1; }
echo no | $S/avdmanager create avd -n tv -k "$IMG" -d tv_1080p > /dev/null
fi
sudo chmod 666 /dev/kvm
nohup $ANDROID_HOME/emulator/emulator -avd tv -no-window -no-audio -no-boot-anim -no-snapshot -gpu swiftshader_indirect -memory 2048 ${NODNS:+-dns-server 10.255.255.1} > /tmp/emu.log 2>&1 &
sleep 8; pgrep -f 'avd tv' > /dev/null || { cat /tmp/emu.log; exit 1; }
echo "$ANDROID_HOME/platform-tools" >> "${GITHUB_PATH:-/dev/null}"; export PATH=$PATH:$ANDROID_HOME/platform-tools
timeout 300 adb wait-for-device shell 'while [ "$(getprop sys.boot_completed)" != 1 ]; do sleep 2; done' || { tail -30 /tmp/emu.log; exit 1; }
for i in $(seq 1 12); do sleep 5; [ $i -ge 4 ] && adb shell dumpsys window | grep mCurrentFocus | grep -qi launcher && break; done
adb shell dumpsys webviewupdate | grep -m1 'Current WebView package'
