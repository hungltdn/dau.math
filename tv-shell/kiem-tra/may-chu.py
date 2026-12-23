"""The test page's server. Tells the TV to keep nothing, so that a stopped server really is a silent site."""
import functools, http.server, sys
class H(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store"); super().end_headers()
http.server.ThreadingHTTPServer(("", 8787), functools.partial(H, directory=sys.argv[1])).serve_forever()
