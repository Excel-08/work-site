Quick start — local website

Files added:

- index.html — Main page that uses the local CSS/JS and images in this folder.

How to open

1. In your file explorer, open the folder:
   c:\Users\CHIME\Desktop\Work\Web
2. Double-click `index.html` or open it in your browser.

Notes

- The page links to `CSS/bootstrap.css` and `CSS/Web001.css` and to `JS/bootstrap.bundle.js`. Those files are already present in your workspace.
- Images are loaded from the `Image/` and `SVG img/` folders. If some images do not appear, check their filenames and that paths didn't change.
- To serve via a lightweight local server (recommended for some browsers), from the folder run:

```bash
# using Python 3
python -m http.server 8000
```

Then visit http://localhost:8000 in your browser.

Run with Node (backend)

This project now includes a small Node/Express backend that serves the static files and exposes a contact API at `/api/contact`.

1. From the project folder run:

```bash
npm install
npm start
```

2. Open http://localhost:3000 in your browser. The contact form will POST to `/api/contact` and messages will be appended to `data/messages.log`.

Notes

- If you prefer automatic reload during development, install the dev dependencies and run `npm run dev` (nodemon will restart the server on changes).
- If you previously opened `index.html` directly from the filesystem (file://), the contact form's fetch will fail — serve files via the Node server or a static server.
