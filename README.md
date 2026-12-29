# Ramesh H — Portfolio

A responsive portfolio website built with HTML, CSS and vanilla JavaScript. No build tools, API keys or external libraries are required.

## Prepare before publishing

1. Copy your existing résumé PDF to `assets/documents/resume.pdf`. The Download résumé button uses this exact path.
2. Copy your real ExpenseTrack dashboard screenshot (optional) to `assets/images/expensetrack.png`. Without it the site displays an illustrative dashboard graphic, not an actual screenshot.
3. Test your email, GitHub, LinkedIn, project live-demo URLs, and source code links. These URLs come from your supplied HTML and have not been independently verified.
4. Confirm that all listed technical skills and experience accurately reflect what you can discuss in an interview.
5. After publishing, add the public site URL as a canonical tag and `og:url` in the HTML. Add an absolute `og:image` URL pointing to a portfolio share thumbnail if you have one.

## Project structure

```
ramesh-portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── documents/
│   │   └── resume.pdf            (add your own)
│   └── images/
│       ├── favicon.png
│       └── expensetrack.png      (optional, add your own)
└── README.md
```

## Preview

Open `index.html` in a browser, or run the following command inside the portfolio directory and open http://localhost:8000:

```bash
python -m http.server 8000
```

## Publish using GitHub Pages

Create a new public repository (or use the existing portfolio repository), upload the project contents at its root, commit the changes, then in the repository's Settings → Pages select **Deploy from a branch**, choose the main branch and **/(root)**, and save. Once the site is deployed, open its published URL and check the desktop/mobile layouts and links.

## Customise

- Edit text, projects, skills and links in `index.html`.
- Edit colour variables at the top of `css/style.css` to change the appearance.
- Edit `js/script.js` to customise the menu, filters, progress bar, theme toggle or animations.

The site defaults to dark mode, with a persistent light/dark theme toggle. All content is available with JavaScript disabled, and animations respect the visitor's reduced-motion preference.
