package com.bunchuyenthanhly.dautv;

import android.annotation.SuppressLint;
import android.annotation.TargetApi;
import android.app.Activity;
import android.content.Context;
import android.content.pm.ApplicationInfo;
import android.net.ConnectivityManager;
import android.net.Network;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.os.SystemClock;
import android.view.Gravity;
import android.view.KeyEvent;
import android.view.View;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.ServiceWorkerClient;
import android.webkit.ServiceWorkerController;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.TextView;

/** The whole app: one full-screen web page, the remote's keys, and a few questions of its own. */
public class MainActivity extends Activity {
    static final String MARK = " DauDenTV/1";
    /** Holding Back this long asks to leave, whatever the page is doing. */
    static final long HOLD_BACK = 1200;
    /** A first load that has shown nothing for this long gets the "try again" panel. */
    static final long SLOW = 30000;
    /** The file has a copy of the game, so the site gets less time. */
    static final long SLOW_SITE = 20000;

    /** What the page finds in the shell: a way out, for after its own "stop playing?" question. */
    static final String HELLO = "window.DauTV={exit:function(){location.href='" + Links.LEAVE_NOW + "'}}";

    private final Handler clock = new Handler(Looper.getMainLooper());
    private FrameLayout root;
    private TextView splash;
    WebView web;
    Panel panel;
    private String start;
    /** the copy of the game carried in the file, or null */
    private Inside inside;
    /** the site did not give the game this time, so the copy in the file is played; the next launch asks the site again */
    volatile boolean fromFile;
    /** the page is on screen; until then Back asks to leave at once */
    boolean ready;
    /** the panel on screen is about a page that did not open */
    boolean broken;
    private boolean failed, backDown, backHeld;
    private int tries;
    private long lastCrash = -60000;
    private ConnectivityManager net;
    private ConnectivityManager.NetworkCallback netWatch;

    @Override protected void onCreate(Bundle saved) {
        super.onCreate(saved);
        start = getString(R.string.start_url);
        if (carriesGame()) {
            inside = new Inside(getAssets());
            watchWorker();
        }
        root = new FrameLayout(this);
        root.setBackgroundResource(R.color.nen);
        setContentView(root);
        splash = new TextView(this);
        splash.setText(R.string.dang_mo);
        splash.setTextSize(android.util.TypedValue.COMPLEX_UNIT_DIP, 28);
        splash.setTextColor(0xFFFFFFFF);
        splash.setGravity(Gravity.CENTER);
        splash.setBackgroundResource(R.color.nen);
        root.addView(splash, full());
        panel = new Panel(this);
        root.addView(panel, full());
        fullScreen();
        makeWeb();
        if (web != null && Links.tooOld(engineName())) {
            panel.show(R.string.cu_hoi, R.string.cu_them, R.string.dong, leave, R.string.cu_mo, new Runnable() {
                @Override public void run() { closePanel(); open(); }
            });
        } else open();
    }

    private static FrameLayout.LayoutParams full() { return new FrameLayout.LayoutParams(-1, -1); }

    @SuppressWarnings("deprecation")
    private void fullScreen() {
        getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
                | View.SYSTEM_UI_FLAG_LAYOUT_STABLE);
    }

    @Override public void onWindowFocusChanged(boolean on) {
        super.onWindowFocusChanged(on);
        if (on) fullScreen();
    }

    // ---------------------------------------------------------------- the page

    String engineName() { return web.getSettings().getUserAgentString(); }

    /** While the copy in the file is played, the page's offline worker must not fetch parts of another version. */
    void watchWorker() {
        ServiceWorkerController.getInstance().setServiceWorkerClient(new ServiceWorkerClient() {
            @Override public WebResourceResponse shouldInterceptRequest(WebResourceRequest r) { return fromFile ? Inside.none() : null; }
        });
    }

    /** True when the game goes on from the file. A panel for the parents is then not needed. */
    private boolean useFile(String why) {
        if (inside == null || fromFile) return false;
        android.util.Log.i("DauTV", "playing the copy in the file: " + why);
        fromFile = true;
        clock.post(new Runnable() { @Override public void run() { if (web != null) { web.stopLoading(); open(); } } });
        return true;
    }

    boolean carriesGame() { return getResources().getBoolean(R.bool.carries_game); }

    WebView newWeb() { return new WebView(this); }

    @SuppressLint("SetJavaScriptEnabled")
    private void makeWeb() {
        try {
            web = newWeb();
        } catch (RuntimeException e) {          // the TV has no web engine, or it is being updated right now
            web = null;
            return;
        }
        if ((getApplicationInfo().flags & ApplicationInfo.FLAG_DEBUGGABLE) != 0) WebView.setWebContentsDebuggingEnabled(true);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);                       // the child's progress (localStorage), kept between launches
        s.setMediaPlaybackRequiresUserGesture(false);       // the voice may speak before the first key press
        s.setUseWideViewPort(true);                         // follow the page's own viewport line
        s.setLoadWithOverviewMode(true);
        s.setTextZoom(100);                                 // the TV's font size must not break the layout
        s.setSupportZoom(false);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        s.setUserAgentString(s.getUserAgentString() + MARK);
        web.setBackgroundColor(getColorNow(R.color.nen));
        web.setFocusable(true);
        web.setFocusableInTouchMode(true);
        web.setHorizontalScrollBarEnabled(false);
        web.setVerticalScrollBarEnabled(false);
        web.setLongClickable(false);
        web.setOnLongClickListener(new View.OnLongClickListener() { @Override public boolean onLongClick(View v) { return true; } });
        web.setWebChromeClient(new WebChromeClient());
        web.setWebViewClient(new Client());
        root.addView(web, 0, full());
    }

    @SuppressWarnings("deprecation")
    private int getColorNow(int id) { return getResources().getColor(id); }

    private void open() {
        if (web == null) makeWeb();
        if (web == null) { broken(R.string.cu_hoi, R.string.cu_them); return; }
        ready = false;
        failed = false;         // reset here and not when a page starts: an error can be reported before that
        splash.setText(R.string.dang_mo);
        splash.setVisibility(View.VISIBLE);
        splash.bringToFront();
        if (panel.isUp()) panel.bringToFront();
        clock.removeCallbacks(load);
        clock.removeCallbacks(slow);
        clock.postDelayed(slow, inside != null && !fromFile ? SLOW_SITE : SLOW);
        web.requestFocus();
        tries = 0;
        load.run();
    }

    /** The page starts once the screen has its size: started earlier it can read a width of 0 and lay itself out for that. */
    private final Runnable load = new Runnable() {
        @Override public void run() {
            if (web == null) return;
            if (sized() || ++tries > 40) { web.loadUrl(start); clock.removeCallbacks(look); clock.postDelayed(look, 400); } else clock.postDelayed(this, 50);
        }
    };

    /** The game can be played long before its last picture has arrived, so the TV part itself is asked for. */
    private final Runnable look = new Runnable() {
        @Override public void run() {
            if (web == null || ready || failed || broken) return;
            final WebView v = web;
            v.evaluateJavascript("!!(window.ddTV&&document.readyState!=='loading')", new ValueCallback<String>() {
                @Override public void onReceiveValue(String yes) { if ("true".equals(yes) && v == web && !ready && !failed) shown(); }
            });
            clock.postDelayed(this, 400);
        }
    };

    boolean sized() { return web.getWidth() > 0; }

    private final Runnable slow = new Runnable() {
        @Override public void run() {
            if (ready) return;
            if (panel.isUp()) clock.postDelayed(this, SLOW); else if (!useFile("the site is slow")) broken(R.string.mang_hoi, R.string.mang_them);
        }
    };

    private void shown() {
        clock.removeCallbacks(slow);
        ready = true;
        web.evaluateJavascript(HELLO, null);
        splash.setVisibility(View.GONE);
        if (broken) closePanel();
        else if (!panel.isUp()) web.requestFocus();
    }

    private void broken(int title, int text) {
        clock.removeCallbacks(slow);
        ready = false;
        broken = true;
        splash.setText("");     // hides the browser's own error page
        splash.setVisibility(View.VISIBLE);
        splash.bringToFront();
        panel.show(title, text, R.string.thu_lai, retry, R.string.dong, leave);
    }

    private final Runnable retry = new Runnable() { @Override public void run() { closePanel(); open(); } };
    private final Runnable leave = new Runnable() { @Override public void run() { finish(); } };
    private final Runnable stay = new Runnable() { @Override public void run() { closePanel(); } };

    void askToLeave() {
        if (panel.isUp()) return;
        panel.show(R.string.thoat_hoi, R.string.thoat_them, R.string.choi_tiep, stay, R.string.thoat, leave);
    }

    private void closePanel() {
        panel.hide();
        broken = false;
        if (web != null) web.requestFocus();
    }

    final class Client extends WebViewClient {
        @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
            String to = r.getUrl().toString();
            if (!r.isForMainFrame() && to.matches("(about|blob|data):.*")) return false;     // the page's own inner frames
            Links.Go go = Links.decide(start, to);
            if (go == Links.Go.ASK_TO_LEAVE) askToLeave();
            if (go == Links.Go.LEAVE) clock.postDelayed(leave, 1500);      // time for the goodbye to be heard
            return go != Links.Go.STAY;
        }

        @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
            return fromFile ? inside.answer(start, r.getUrl()) : null;
        }

        @Override public void onReceivedError(WebView v, WebResourceRequest r, WebResourceError e) {
            if (!r.isForMainFrame()) {
                /* half a game is worse than the copy in the file; the family sync may fail, the game goes on without it */
                if (!ready && Links.file(r.getUrl().getPath()) != null) useFile(r.getUrl().getPath() + " " + (e == null ? "" : e.getErrorCode()));
                return;
            }
            failed = true;
            if (!useFile("no page " + (e == null ? "" : e.getErrorCode()))) broken(R.string.mang_hoi, R.string.mang_them);
        }

        @Override public void onReceivedHttpError(WebView v, WebResourceRequest r, WebResourceResponse e) {
            if (!r.isForMainFrame()) return;
            failed = true;
            if (!useFile("the site says " + (e == null ? 0 : e.getStatusCode()))) broken(R.string.web_hoi, R.string.web_them);
        }

        @Override public void onPageFinished(WebView v, String url) {
            if (failed) return;
            if (inside != null && start.endsWith("/tv/") && start.equals(url)) return;     // only a signpost to the game itself
            shown();
        }

        /** The TV ran out of memory and took the page. The app stays, with a fresh page; progress is on disk. */
        @TargetApi(26)
        @Override public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) {
            if (v != web) return true;
            root.removeView(v);
            v.destroy();
            web = null;
            long now = SystemClock.elapsedRealtime();
            boolean again = now - lastCrash < 60000;
            lastCrash = now;
            if (again) broken(R.string.hong_hoi, R.string.hong_them); else { panel.hide(); broken = false; open(); }
            return true;
        }
    }

    // ---------------------------------------------------------------- the remote

    private final Runnable backLong = new Runnable() {
        @Override public void run() { if (backDown) { backHeld = true; askToLeave(); } }
    };

    @Override public boolean dispatchKeyEvent(KeyEvent e) {
        int code = e.getKeyCode();
        if (Keys.isBack(code)) { back(e); return true; }
        if (panel.isUp()) {
            int k = Keys.forPage(code);
            return super.dispatchKeyEvent(k == code ? e : as(e, k));
        }
        if (web == null || !ready) return super.dispatchKeyEvent(e);
        int k = Keys.forPage(code);
        if (!Keys.isPlay(k)) return super.dispatchKeyEvent(e);
        if (!web.hasFocus()) web.requestFocus();
        web.dispatchKeyEvent(k == code ? e : as(e, k));     // straight to the page: the arrows can never move the focus away
        return true;
    }

    /** Short press: the page's own "back". Long press, or no page yet: ask to leave. Never closes the app without asking. */
    private void back(KeyEvent e) {
        if (e.getAction() == KeyEvent.ACTION_DOWN) {
            if (e.getRepeatCount() > 0 || backDown) return;
            backDown = true;
            backHeld = false;
            clock.postDelayed(backLong, HOLD_BACK);
            return;
        }
        if (e.getAction() != KeyEvent.ACTION_UP || !backDown) return;
        backDown = false;
        clock.removeCallbacks(backLong);
        if (backHeld || e.isCanceled()) return;
        if (panel.isUp()) { if (broken || !ready) finish(); else closePanel(); return; }
        if (web == null || !ready) { askToLeave(); return; }
        long t = SystemClock.uptimeMillis();
        web.dispatchKeyEvent(new KeyEvent(t, t, KeyEvent.ACTION_DOWN, KeyEvent.KEYCODE_ESCAPE, 0));
        web.dispatchKeyEvent(new KeyEvent(t, t, KeyEvent.ACTION_UP, KeyEvent.KEYCODE_ESCAPE, 0));
    }

    private static KeyEvent as(KeyEvent e, int code) {
        return new KeyEvent(e.getDownTime(), e.getEventTime(), e.getAction(), code, e.getRepeatCount(),
                e.getMetaState(), e.getDeviceId(), 0, e.getFlags(), e.getSource());
    }

    // ---------------------------------------------------------------- coming and going

    @Override protected void onStart() {
        super.onStart();
        net = (ConnectivityManager) getSystemService(Context.CONNECTIVITY_SERVICE);
        if (net == null) return;
        netWatch = new ConnectivityManager.NetworkCallback() {
            @Override public void onAvailable(Network n) {
                clock.post(new Runnable() { @Override public void run() { if (broken && web != null) retry.run(); } });
            }
        };
        try { net.registerDefaultNetworkCallback(netWatch); } catch (RuntimeException e) { netWatch = null; }
    }

    @Override protected void onStop() {
        if (netWatch != null) { net.unregisterNetworkCallback(netWatch); netWatch = null; }
        super.onStop();
    }

    @Override protected void onResume() {
        super.onResume();
        if (web != null) { web.onResume(); web.resumeTimers(); }
    }

    /** Home, or the TV going to sleep: the voice and the music stop with the picture. */
    @Override protected void onPause() {
        backDown = false;
        clock.removeCallbacks(backLong);
        if (web != null) { web.onPause(); web.pauseTimers(); }
        super.onPause();
    }

    @Override protected void onDestroy() {
        clock.removeCallbacksAndMessages(null);
        if (web != null) { root.removeView(web); web.destroy(); web = null; }
        super.onDestroy();
    }
}
