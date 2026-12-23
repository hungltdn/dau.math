package com.bunchuyenthanhly.dautv;

import android.view.KeyEvent;

/** What each button of the remote means to the page. Remotes and game pads name the same button differently. */
final class Keys {
    private Keys() {}

    /** The key the page gets. Anything not listed is passed on as it is, so volume and home keep working. */
    static int forPage(int code) {
        switch (code) {
            case KeyEvent.KEYCODE_DPAD_CENTER:
            case KeyEvent.KEYCODE_NUMPAD_ENTER:
            case KeyEvent.KEYCODE_BUTTON_A:
            case KeyEvent.KEYCODE_BUTTON_SELECT:
                return KeyEvent.KEYCODE_ENTER;
            default:
                return code;
        }
    }

    /** The five keys the games are played with. */
    static boolean isPlay(int code) {
        return code == KeyEvent.KEYCODE_ENTER || code == KeyEvent.KEYCODE_DPAD_UP || code == KeyEvent.KEYCODE_DPAD_DOWN
                || code == KeyEvent.KEYCODE_DPAD_LEFT || code == KeyEvent.KEYCODE_DPAD_RIGHT;
    }

    /** Back never closes the app by itself; the page gets it as Escape. */
    static boolean isBack(int code) {
        return code == KeyEvent.KEYCODE_BACK || code == KeyEvent.KEYCODE_ESCAPE || code == KeyEvent.KEYCODE_BUTTON_B;
    }
}
