# eran.xyz

My personal site. Plain HTML, CSS and a little JS. No build step, no trackers.

## Run it locally

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Deploy

Merge to `main`. GitHub Pages publishes it, and Cloudflare sits in front of `eran.xyz`.

Cloudflare caches CSS and JS for up to 4 hours. When you change `css/styles.css` or
`js/main.js`, bump the `?v=N` number where `index.html` links them, so visitors get
the new file right away.
