# Novum Eye website

Static HTML/CSS/JS rebuild of the Novum Eye landing page (originally built in Framer). No build step.

- Open `index.html` in a browser, or serve the folder with any static host (GitHub Pages works).
- `assets/` holds the images and the demo video.
- Fonts (Orbitron, Tomorrow, Inter) load from Google Fonts.
- Breakpoints follow the original: desktop 1200px+, tablet 810 to 1199px, phone under 810px.
- The waitlist form posts to FormSubmit because Framer's form service cannot be copied. Signups are emailed through FormSubmit (free). The endpoint is `WAITLIST_ENDPOINT` in `main.js`.

## Security notes

- No secrets, API keys or tokens are in this repo. All scripts and fonts are served from this site (no third-party scripts).
- A Content-Security-Policy meta tag limits what the page can load. Only `formsubmit.co` is allowed for the waitlist form.
- User input is never written into the page as HTML (only `textContent`), so there is no XSS path from the form.
- The waitlist email address that receives signups is part of the FormSubmit URL in `main.js`. Before making this repo or site public, replace it with the random alias FormSubmit gives after activation.
