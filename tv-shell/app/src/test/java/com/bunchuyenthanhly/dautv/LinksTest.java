package com.bunchuyenthanhly.dautv;

import static org.junit.Assert.*;
import org.junit.Test;

public class LinksTest {
    private static final String HOME = "https://dau.bunchuyenthanhly.com/tv/";

    @Test public void staysOnTheAppsOwnSite() {
        assertEquals(Links.Go.STAY, Links.decide(HOME, HOME));
        assertEquals(Links.Go.STAY, Links.decide(HOME, "https://dau.bunchuyenthanhly.com/hoc-toan.html?a=1#b"));
        assertEquals(Links.Go.STAY, Links.decide(HOME, "HTTPS://DAU.bunchuyenthanhly.com:443/"));
        assertEquals(Links.Go.STAY, Links.decide("http://10.0.2.2:8787/tv/", "http://10.0.2.2:8787/x"));
    }

    @Test public void neverOpensAnotherSite() {
        String[] out = { "https://example.com/", "http://dau.bunchuyenthanhly.com/", "https://dau.bunchuyenthanhly.com:8443/",
            "https://dau.bunchuyenthanhly.com.example.com/", "https://dau.bunchuyenthanhly.com@example.com/",
            "https://bunchuyenthanhly.com/", "file:///sdcard/a.html", "javascript:alert(1)", "intent://x#Intent;end",
            "market://details?id=x", "about:blank", "dautv://khac", "https://a b", "", null };
        for (String u : out) assertEquals(String.valueOf(u), Links.Go.BLOCK, Links.decide(HOME, u));
    }

    @Test public void thePageCanAskToLeave() {
        assertEquals(Links.Go.ASK_TO_LEAVE, Links.decide(HOME, "dautv://thoat"));
        assertEquals(Links.Go.ASK_TO_LEAVE, Links.decide(HOME, "dautv://thoat/"));
    }

    @Test public void afterThePagesOwnQuestionItLeaves() {
        assertEquals(Links.Go.LEAVE, Links.decide(HOME, "dautv://nghi"));
    }

    @Test public void findsTheGameInTheFile() {
        assertEquals("index.html", Links.file("/"));
        assertEquals("index.html", Links.file(null));
        assertEquals("tv.js", Links.file("/tv.js"));
        assertEquals("fonts/a.woff2", Links.file("/fonts/a.woff2"));
        assertEquals("hoc-toan.html", Links.file("/hoc-toan"));
        assertNull("the family sync goes to the network", Links.file("/api/family"));
        assertEquals("the live app's offline copy is never fetched", "-", Links.file("/sw.js"));
        assertEquals("audio/mpeg", Links.type("vo-1.mp3"));
    }

    @Test public void readsTheEngineVersion() {
        String ua = "Mozilla/5.0 (Linux; Android 11; MiTV; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/%s Mobile Safari/537.36";
        assertEquals(66, Links.engine(String.format(ua, "66.0.3359.158")));
        assertTrue(Links.tooOld(String.format(ua, "110.0.0.0")));
        assertFalse(Links.tooOld(String.format(ua, "111.0.0.0")));
        assertFalse(Links.tooOld("unknown"));
        assertFalse(Links.tooOld(null));
    }
}
