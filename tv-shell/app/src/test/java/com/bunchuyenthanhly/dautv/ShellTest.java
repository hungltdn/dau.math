package com.bunchuyenthanhly.dautv;

import static org.junit.Assert.*;
import static org.robolectric.Shadows.shadowOf;

import android.net.Uri;
import android.view.KeyEvent;
import android.view.View;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import java.util.Collections;
import java.util.Map;
import java.util.concurrent.TimeUnit;
import java.util.ArrayList;
import java.util.List;
import org.junit.Before;
import org.junit.Test;
import org.junit.runner.RunWith;
import org.robolectric.Robolectric;
import org.robolectric.RobolectricTestRunner;
import org.robolectric.android.controller.ActivityController;
import org.robolectric.annotation.Config;
import org.robolectric.shadows.ShadowLooper;

/** Drives the real activity with key events on Android's own framework code. The web engine itself is a stand-in here. */
@RunWith(RobolectricTestRunner.class)
@Config(sdk = 27)
public class ShellTest {
    /** The app with a page that only writes down the keys it gets, as "down 66" / "up 66". */
    public static class Listening extends MainActivity {
        final List<String> page = new ArrayList<>();
        boolean big = true;
        @Override boolean sized() { return big; }
        @Override WebView newWeb() {
            return new WebView(this) {
                @Override public boolean dispatchKeyEvent(KeyEvent e) {
                    page.add((e.getAction() == KeyEvent.ACTION_DOWN ? "down " : "up ") + e.getKeyCode() + (e.getRepeatCount() > 0 ? " r" : ""));
                    return true;
                }
            };
        }
    }

    public static class OldTv extends Listening {
        @Override String engineName() { return "Android 9; wv) Version/4.0 Chrome/69.0.3497.100"; }
    }

    private ActivityController<Listening> life;
    private Listening a;
    private List<String> page;

    @Before public void open() {
        life = Robolectric.buildActivity(Listening.class).create().start().resume().visible();
        a = life.get();
        page = a.page;
    }

    private String url() { return shadowOf(a.web).getLastLoadedUrl(); }
    private MainActivity.Client client() { return (MainActivity.Client) shadowOf(a.web).getWebViewClient(); }
    private void loaded() { client().onPageFinished(a.web, url()); }
    private void key(int action, int code, int repeat) { a.dispatchKeyEvent(new KeyEvent(0, 0, action, code, repeat)); }
    /** the TV has drawn the screen before anyone can press a key */
    private void press(int code) { ShadowLooper.idleMainLooper(); key(KeyEvent.ACTION_DOWN, code, 0); key(KeyEvent.ACTION_UP, code, 0); }
    private void wait(int ms) { ShadowLooper.idleMainLooper(ms, TimeUnit.MILLISECONDS); }

    private static WebResourceRequest to(final String url, final boolean main) {
        return new WebResourceRequest() {
            @Override public Uri getUrl() { return Uri.parse(url); }
            @Override public boolean isForMainFrame() { return main; }
            @Override public boolean isRedirect() { return false; }
            @Override public boolean hasGesture() { return true; }
            @Override public String getMethod() { return "GET"; }
            @Override public Map<String, String> getRequestHeaders() { return Collections.emptyMap(); }
        };
    }

    @Test public void opensTheAppWithStorageAndSound() {
        assertEquals(a.getString(R.string.start_url), url());
        WebSettings s = a.web.getSettings();
        assertTrue(s.getJavaScriptEnabled());
        assertTrue(s.getDomStorageEnabled());
        assertFalse(s.getMediaPlaybackRequiresUserGesture());
        assertFalse(s.getAllowFileAccess());
        assertTrue(s.getUserAgentString().endsWith("DauDenTV/1"));
    }

    @Test public void arrowsAndOkReachThePage() {
        loaded();
        press(KeyEvent.KEYCODE_DPAD_LEFT);
        press(KeyEvent.KEYCODE_DPAD_CENTER);
        press(KeyEvent.KEYCODE_BUTTON_A);
        assertEquals("[down 21, up 21, down 66, up 66, down 66, up 66]", page.toString());
    }

    @Test public void holdingOkKeepsRepeating() {
        loaded();
        key(KeyEvent.ACTION_DOWN, KeyEvent.KEYCODE_DPAD_CENTER, 0);
        key(KeyEvent.ACTION_DOWN, KeyEvent.KEYCODE_DPAD_CENTER, 1);
        key(KeyEvent.ACTION_UP, KeyEvent.KEYCODE_DPAD_CENTER, 0);
        assertEquals("[down 66, down 66 r, up 66]", page.toString());
    }

    @Test public void backGoesToThePageAndNeverCloses() {
        loaded();
        for (int i = 0; i < 30; i++) press(KeyEvent.KEYCODE_BACK);
        assertEquals(60, page.size());
        assertEquals("down 111", page.get(0));
        assertFalse(a.panel.isUp());
        assertFalse(a.isFinishing());
    }

    @Test public void holdingBackAsksAndOkMeansPlayOn() {
        loaded();
        key(KeyEvent.ACTION_DOWN, KeyEvent.KEYCODE_BACK, 0);
        wait((int) MainActivity.HOLD_BACK + 50);
        assertTrue(a.panel.isUp());
        key(KeyEvent.ACTION_UP, KeyEvent.KEYCODE_BACK, 0);
        assertTrue("letting go must not close the question", a.panel.isUp());
        assertTrue(page.isEmpty());
        assertTrue(a.panel.first.hasFocus());
        assertEquals(a.getString(R.string.choi_tiep), a.panel.first.getText().toString());
        press(KeyEvent.KEYCODE_DPAD_CENTER);
        assertFalse(a.panel.isUp());
        assertFalse(a.isFinishing());
        press(KeyEvent.KEYCODE_DPAD_RIGHT);
        assertEquals("[down 22, up 22]", page.toString());
    }

    @Test public void thePageAsksToLeaveAndTheSecondButtonLeaves() {
        loaded();
        assertTrue(client().shouldOverrideUrlLoading(a.web, to("dautv://thoat", true)));
        assertTrue(a.panel.isUp());
        assertFalse(a.isFinishing());
        a.panel.second.requestFocus();
        press(KeyEvent.KEYCODE_DPAD_CENTER);
        assertTrue(a.isFinishing());
        assertTrue(page.isEmpty());
    }

    @Test public void thePagesOwnGoodbyeLeavesWithoutASecondQuestion() {
        loaded();
        assertTrue(client().shouldOverrideUrlLoading(a.web, to("dautv://nghi", true)));
        assertFalse(a.panel.isUp());
        assertFalse("the goodbye is heard first", a.isFinishing());
        wait(1600);
        assertTrue(a.isFinishing());
    }

    @Test public void backOnTheQuestionMeansPlayOn() {
        loaded();
        a.askToLeave();
        press(KeyEvent.KEYCODE_BACK);
        assertFalse(a.panel.isUp());
        assertFalse(a.isFinishing());
    }

    @Test public void otherSitesDoNotOpen() {
        assertTrue(client().shouldOverrideUrlLoading(a.web, to("https://example.com/", true)));
        assertFalse(client().shouldOverrideUrlLoading(a.web, to(url(), true)));
        assertFalse(a.panel.isUp());
    }

    @Test public void noNetworkShowsTryAgainAndItWorks() {
        client().onReceivedError(a.web, to(url(), true), (WebResourceError) null);
        loaded();                                     // the engine also reports its own error page as finished
        assertTrue(a.panel.isUp());
        assertTrue(a.broken);
        assertFalse(a.ready);
        String before = url();
        press(KeyEvent.KEYCODE_DPAD_CENTER);
        assertFalse(a.panel.isUp());
        assertEquals(before, url());
        loaded();
        assertTrue(a.ready);
    }

    @Test public void aMissingPictureIsNotAFailure() {
        client().onReceivedError(a.web, to(url() + "x.webp", false), (WebResourceError) null);
        loaded();
        assertTrue(a.ready);
        assertFalse(a.panel.isUp());
    }

    @Test public void aPageThatHangsGetsThePanelAndRecovers() {
        wait((int) MainActivity.SLOW + 50);
        assertTrue(a.panel.isUp());
        loaded();
        assertFalse(a.panel.isUp());
        assertTrue(a.ready);
    }

    @Test public void survivesTheTvTakingThePage() {
        loaded();
        View old = a.web;
        assertTrue(client().onRenderProcessGone(a.web, null));
        assertNotSame(old, a.web);
        assertEquals(a.getString(R.string.start_url), url());
        assertFalse(a.panel.isUp());
        client().onRenderProcessGone(a.web, null);
        assertTrue("twice in a minute: ask instead of looping", a.panel.isUp());
        press(KeyEvent.KEYCODE_DPAD_CENTER);
        assertEquals(a.getString(R.string.start_url), url());
    }

    @Test public void anOldEngineAsksForAnUpdateButCanStillTry() {
        OldTv old = Robolectric.buildActivity(OldTv.class).create().start().resume().visible().get();
        assertTrue(old.panel.isUp());
        assertNull("nothing opens before the parents choose", shadowOf(old.web).getLastLoadedUrl());
        ShadowLooper.idleMainLooper();
        old.panel.second.requestFocus();
        old.dispatchKeyEvent(new KeyEvent(0, 0, KeyEvent.ACTION_DOWN, KeyEvent.KEYCODE_DPAD_CENTER, 0));
        old.dispatchKeyEvent(new KeyEvent(0, 0, KeyEvent.ACTION_UP, KeyEvent.KEYCODE_DPAD_CENTER, 0));
        assertFalse(old.panel.isUp());
        assertEquals(old.getString(R.string.start_url), shadowOf(old.web).getLastLoadedUrl());
        assertFalse(old.isFinishing());
    }

    public static class Packed extends Listening {
        @Override boolean carriesGame() { return true; }
        @Override void watchWorker() { }
    }

    private Packed packed() {
        Packed p = Robolectric.buildActivity(Packed.class).create().start().resume().visible().get();
        assertFalse("the site is asked first", p.fromFile);
        return p;
    }

    @Test public void withNoNetworkTheCopyInTheFileIsPlayed() {
        Packed p = packed();
        MainActivity.Client c = (MainActivity.Client) shadowOf(p.web).getWebViewClient();
        c.onReceivedError(p.web, to(url(), true), (WebResourceError) null);
        c.onPageFinished(p.web, "x");
        wait(100);
        assertTrue(p.fromFile);
        assertFalse("no panel", p.panel.isUp());
        c.onPageFinished(p.web, "https://dau.bunchuyenthanhly.com/?tv");
        assertTrue(p.ready);
        c.onReceivedError(p.web, to(url(), true), (WebResourceError) null);
        assertTrue("the file failed as well", p.panel.isUp());
    }

    @Test public void aSlowSiteAndAHalfLoadedGameGoToTheFileToo() {
        Packed p = packed();
        wait((int) MainActivity.SLOW_SITE + 50);
        assertTrue(p.fromFile);
        assertFalse(p.panel.isUp());
        Packed q = packed();
        MainActivity.Client c = (MainActivity.Client) shadowOf(q.web).getWebViewClient();
        c.onReceivedError(q.web, to("https://dau.bunchuyenthanhly.com/api/family", false), (WebResourceError) null);
        assertFalse("sync may fail", q.fromFile);
        c.onReceivedError(q.web, to("https://dau.bunchuyenthanhly.com/tv.js", false), (WebResourceError) null);
        assertTrue(q.fromFile);
    }

    public static class Late extends Listening { { big = false; } }

    @Test public void thePageWaitsForTheScreensSize() {
        Late l = Robolectric.buildActivity(Late.class).create().start().resume().visible().get();
        assertNull(shadowOf(l.web).getLastLoadedUrl());
        l.big = true;
        wait(60);
        assertEquals(l.getString(R.string.start_url), shadowOf(l.web).getLastLoadedUrl());
    }

    @Test public void homeAndBackAgain() {
        loaded();
        key(KeyEvent.ACTION_DOWN, KeyEvent.KEYCODE_BACK, 0);
        life.pause().stop();
        assertTrue(shadowOf(a.web).wasOnPauseCalled());
        wait(3000);
        assertFalse(a.panel.isUp());
        life.start().resume();
        assertTrue(shadowOf(a.web).wasOnResumeCalled());
        assertTrue(a.ready);
        life.pause().stop().destroy();
    }
}
