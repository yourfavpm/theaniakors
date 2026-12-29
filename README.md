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
- **Wedding party names and roles** → the `party-list` blocks in `index.html`. Add a person by copying one `<li class="party-person">` and changing the initial and the name. Give someone a title by adding `lead` to the class and a `<span class="person-role">` line
- **The envelope opener** (letter wording, the B&D monogram on the seal, the hint text) → the `#loader` block at the top of `index.html`
- **Animations** → the MOTION block at the bottom of `style.css` and the MOTION block at the bottom of `script.js`. Every animation is switched off automatically for anyone with reduced motion turned on in their system settings
- **The color palette section** → the `.palette` section in `index.html`. To change a color, edit its `data-hex` and the inline `--c` on that swatch, the matching stop in `.palette-ribbon` in `style.css`, and the `:root` token if it is one the rest of the site uses
- **Falling petals** → `sowPetals()` in `script.js`. Change `count` for more or fewer, or the opacity range on `--peak`
- **Colors, fonts, spacing, animations** → `style.css` (the Ivory to Burgundy palette is defined at the very top under `:root`; the old plum/rose/gold names are kept as aliases so older rules still work)
- **The envelope animation** (flap, seal, letter rise) → the "Envelope opener" block near the top of `style.css`
- **Florals** → the `<svg class="bot-defs">` sprite at the top of `index.html` holds four shapes: `bot-sprig`, `bot-rose`, `bot-bloom` and `bot-branch`. Drop one anywhere with `<svg class="..."><use href="#bot-sprig"></use></svg>`. Colours and placements live in the BOTANICALS block in `style.css`
- **Countdown dates, RSVP/guestbook behavior, interactions** → `script.js`
- **Background music** → replace `assets/wedding-song.mp3` with another file of the same name, or update the `src` path in the `<audio>` tag in `index.html`
- **Photos** → replace the files inside `assets/photos/` if you want to swap in new images, while keeping the same filenames for the existing layout

## Notes
- The landing page is a full-screen burgundy invitation with raised floral relief, a ribbon band down the centre and a gold laurel wax seal. Breaking the seal starts the music, cracks the seal away, and parts the two halves like doors to reveal the page. Scrolling is locked until the seal is broken.
- The relief is all SVG, no images. Sixteen flower motifs are defined once in `index.html` and placed about three hundred times by reference. The raised look comes from one lighting filter, `#reliefRaise`, applied over the whole sheet so everything is lit from the same direction. To make the embossing softer or harder, change `specularConstant` and `flood-opacity` in that filter.
- The palette is six colors: ivory, bone, sage, olive, rosewood and burgundy, with brass as the only metal. Where the site needs something darker, for the hero, the save-the-dates and the footer, it uses burgundy and olive in shadow rather than two extra colors. Those shades live in `:root` as `--wine` and `--olive-deep` and are marked as shades, not palette colors. Ivory is the ground, sage carries the middle of the page as a real surface colour (FAQ, guestbook, gallery band, party panels, registry cards, form rules), and burgundy anchors the hero, the save-the-dates and the footer.
- There is a Colors of the Day section between the save-the-dates and the wedding party. It shows the full ivory to burgundy run with names and hex codes, which shades lead on each of the two days, and the brass note. Tapping a swatch copies its code, which is handy when buying fabric or briefing a printer.
- Motion: a sage-to-burgundy scroll progress bar, a nav that tucks away going down and returns going up, a slow drift on the hero photograph, headings that arrive word by word, lists that arrive one item at a time, foliage that sways, petals drifting down the page, and countdown digits that tick over when they change.
- Dates: court wedding Saturday 20 March 2027, then igba nkwu, white wedding and reception all on Saturday 14 August 2027 at one venue in Lagos.
- The RSVP form and guestbook currently only work *within a single browser session* — refreshing the page resets them. They are not yet connected to a database, so responses aren't saved anywhere permanent.
- The wedding party is a roster of names with initial medallions, not photos. Amara Okoye and Steve get the lead treatment as Chief Bridesmaid and Best Man.
- Florals run through the page: branches behind the envelope, watermark branches in the corners of the story, party, registry, RSVP and guestbook sections, and sprig ornaments under the section headings and in the footer.
- Still placeholder: registry links, both venue names, and wedding party photos if you decide you want them.
- Gallery images use the uploaded wedding photos, but photo-03 repeats across four tiles and photos 06 to 12 are unused.

## Deployment
- **Netlify**: drag and drop the whole folder, or connect the repo and use the included `netlify.toml`.
- **Vercel**: import the folder as a static project; the included `vercel.json` keeps the site clean-url friendly.
- No build step is required. `index.html` is the entry point.
