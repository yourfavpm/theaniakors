# Benita & Daniel — Wedding Website

## Folder structure
```
theaniakors/
├── index.html          → the main page
├── style.css           → all styling
├── script.js           → all interactivity (countdowns, RSVP, guestbook, animations)
├── assets/
│   ├── wedding-song.mp3 → background music
│   └── photos/          → hero, gallery, and wedding party images
├── netlify.toml         → Netlify static deploy config
├── vercel.json          → Vercel static deploy config
└── README.md            → this file
```

## How to open it
1. Keep all files and folders together exactly as they are — don't rename or move `style.css`, `script.js`, or the `assets` folder, since `index.html` links to them by relative path.
2. Open the whole `theaniakors` folder in VS Code (File → Open Folder).
3. To preview: install the **"Live Server"** extension in VS Code, then right-click `index.html` → "Open with Live Server". This runs it on a local server, which some browser features (like audio autoplay policies) behave better with than double-clicking the file directly.
   - Alternatively, just double-click `index.html` to open it directly in a browser — it will still work, just without live-reload while editing.

## Where to edit things
- **Text content** (names, dates, wedding party, FAQ answers, registry links) → `index.html`
- **Colors, fonts, spacing, animations** → `style.css` (color palette is defined at the very top under `:root`)
- **Countdown dates, RSVP/guestbook behavior, interactions** → `script.js`
- **Background music** → replace `assets/wedding-song.mp3` with another file of the same name, or update the `src` path in the `<audio>` tag in `index.html`
- **Photos** → replace the files inside `assets/photos/` if you want to swap in new images, while keeping the same filenames for the existing layout

## Notes
- The RSVP form and guestbook currently only work *within a single browser session* — refreshing the page resets them. They are not yet connected to a database, so responses aren't saved anywhere permanent. Let me know if you want that made functional.
- Gallery images now use the uploaded wedding photos.
- Wedding party cards now use photo portraits instead of initials.

## Deployment
- **Netlify**: drag and drop the whole folder, or connect the repo and use the included `netlify.toml`.
- **Vercel**: import the folder as a static project; the included `vercel.json` keeps the site clean-url friendly.
- No build step is required. `index.html` is the entry point.
