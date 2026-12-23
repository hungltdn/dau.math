package com.bunchuyenthanhly.dautv;

import android.content.res.AssetManager;
import android.net.Uri;
import android.webkit.WebResourceResponse;
import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.util.HashMap;
import java.util.Map;

/**
 * A copy of the whole game carried in the file, played when the site can't give it: no network on the first launch,
 * or a site without the TV version. It answers under the site's own address, so the child's progress is one and the same
 * whichever copy is played. Only the family sync (/api/) still goes to the network.
 */
final class Inside {
    private final AssetManager files;

    Inside(AssetManager files) { this.files = files; }

    /** The answer from the file, or null when the request belongs to the network. */
    WebResourceResponse answer(String start, Uri url) {
        if (Links.decide(start, url.toString()) != Links.Go.STAY) return null;
        String name = Links.file(url.getPath());
        if (name == null) return null;
        try {
            InputStream in = files.open("web/" + name);
            return reply(200, "OK", Links.type(name), in);
        } catch (IOException e) {
            return none();
        }
    }

    static WebResourceResponse none() {
        return reply(404, "Not Found", "text/plain", new ByteArrayInputStream(new byte[0]));
    }

    private static WebResourceResponse reply(int code, String why, String type, InputStream in) {
        Map<String, String> h = new HashMap<>();
        h.put("Cache-Control", "no-store");
        h.put("X-Dau-Den", "file");
        boolean words = type.startsWith("text/") || type.endsWith("json") || type.endsWith("manifest+json");
        return new WebResourceResponse(type, words ? "utf-8" : null, code, why, h, in);
    }
}
