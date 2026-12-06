# Alexander Evander Relano — career portfolio

Static one-page site. Plain HTML, CSS, and `site.js`. No framework, no bundler, and no build step.

Drop a portrait at `assets/photo.jpg` and it replaces the initials. Add a project by appending one object to the `projects` array in `site.js`. The Projects section stays hidden while that array is empty.

## Open locally

Open `index.html` in a browser.

Or serve the folder:

```bash
python3 -m http.server 8080
```

Then visit http://localhost:8080

## GitHub Pages

`.github/workflows/pages.yml` is included so the site can be published later. GitHub Pages is not enabled for this private draft. The workflow succeeds only after Pages is turned on for a GitHub repository. The page sends `noindex, nofollow` until that changes.

Remove the robots meta tag in `index.html` if the site should be indexed.
