package com.bunchuyenthanhly.dautv;

import java.net.URI;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/** Where the page may go, and how new the TV's web engine is. No Android classes here, so it is tested on its own. */
final class Links {
    /** The page asks for the "stop playing?" panel by going to this address. */
    static final String LEAVE = "dautv://thoat";
    /** The app's styles use color-mix() and :has(); older engines draw it broken. */
    static final int OLDEST_ENGINE = 111;

    /** The page has asked the child itself and the answer was yes. */
    static final String LEAVE_NOW = "dautv://nghi";

    enum Go { STAY, ASK_TO_LEAVE, LEAVE, BLOCK }

    private Links() {}

    /** A child must never end up on another site: only pages with the start page's own scheme, host and port open. */
    static Go decide(String start, String url) {
        if (url == null) return Go.BLOCK;
        if (url.equals(LEAVE) || url.equals(LEAVE + "/")) return Go.ASK_TO_LEAVE;
        if (url.equals(LEAVE_NOW) || url.equals(LEAVE_NOW + "/")) return Go.LEAVE;
        String home = origin(start), to = origin(url);
        return home != null && home.equals(to) ? Go.STAY : Go.BLOCK;
    }

    private static String origin(String url) {
        try {
            URI u = new URI(url);
            String s = u.getScheme(), h = u.getHost();
            if (s == null || h == null || u.getRawUserInfo() != null) return null;
            s = s.toLowerCase(java.util.Locale.ROOT);
            if (!s.equals("https") && !s.equals("http")) return null;
            int p = u.getPort() == -1 ? (s.equals("https") ? 443 : 80) : u.getPort();
            return s + "://" + h.toLowerCase(java.util.Locale.ROOT) + ":" + p;
        } catch (java.net.URISyntaxException e) {
            return null;
        }
    }

    /** The game's file behind an address, or null for the family sync, which is not in the file. The names follow the site's own rules. */
    static String file(String path) {
        if (path == null || path.isEmpty()) path = "/";
        if (path.equals("/api") || path.startsWith("/api/")) return null;
        if (path.endsWith("/")) path += "index.html";
        if (path.equals("/hoc-toan")) path += ".html";
        if (path.equals("/sw.js")) return "-";      // no offline copy is needed here, and the live app's must never be fetched
        return path.substring(1);
    }

    static String type(String name) {
        String e = name.substring(name.lastIndexOf('.') + 1);
        switch (e) {
            case "html": return "text/html";
            case "js": return "text/javascript";
            case "css": return "text/css";
            case "webp": return "image/webp";
            case "png": return "image/png";
            case "mp3": return "audio/mpeg";
            case "woff2": return "font/woff2";
            case "json": return "application/json";
            case "webmanifest": return "application/manifest+json";
            case "txt": return "text/plain";
            default: return "application/octet-stream";
        }
    }

    private static final Pattern CHROME = Pattern.compile("Chrome/(\\d+)");

    /** The engine's version, or 0 when it does not say. */
    static int engine(String userAgent) {
        Matcher m = CHROME.matcher(userAgent == null ? "" : userAgent);
        if (!m.find()) return 0;
        try { return Integer.parseInt(m.group(1)); } catch (NumberFormatException e) { return 0; }
    }

    static boolean tooOld(String userAgent) {
        int v = engine(userAgent);
        return v > 0 && v < OLDEST_ENGINE;
    }
}
