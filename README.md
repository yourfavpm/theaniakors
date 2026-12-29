# Benita & Daniel - #BecomingTheAniakors

A static wedding website for the celebrations in Lagos, Nigeria.

## Preview locally

There is no build step or framework. In VS Code, open `index.html` with Live Server. Alternatively, from this folder run:

```sh
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Project files

- `index.html` contains the invitation, sections and wedding information.
- `style.css` contains the responsive visual design and animations.
- `script.js` contains the intro, menu, countdown, gallery, RSVP preview and guestbook behavior.
- `assets/photos/` contains the supplied photographs.

## Current information and limits

- The opening is the embroidered invitation and wax seal. The seal opens without starting audio; the music control is user activated. The seal is required to enter, and the opening respects reduced motion.
- The two celebrations are the Court Wedding on March 20, 2027 at 9:00 AM and the Igba Nkwu, White Wedding and Reception on August 14, 2027 at 10:00 AM. Both are in Lagos. Venues are still to be confirmed.
- The wedding party names and roles are included. No wedding-party portraits were supplied, so the page uses initials.
- The gallery uses distinct supplied couple photographs and two supplied Daniel portraits. The story uses supplied couple photos in later chapters; no childhood or reconnection photos were supplied.
- The home, travel and floral photos in the registry are illustrative Unsplash images, not Benita and Daniel's photographs. Sources: [home interior](https://unsplash.com/photos/modern-living-room-with-minimalist-decor-and-neutral-tones-xVZYJePklnk), [travel inspiration](https://unsplash.com/photos/couple-walking-on-a-beach-at-sunset-BdNI_ZsJCyQ), [floral centerpiece](https://unsplash.com/photos/a-large-bouquet-of-flowers-on-a-table-qoEl30StL3A). They are published under the [Unsplash License](https://unsplash.com/license).
- Registry destinations and payment details have not been supplied. The page does not invent them.
- The RSVP form is a visual preview. It does not send responses because this project has no RSVP backend. Guests should use the RSVP details on their invitation.
- Guestbook entries are visible only in the current browser session. No shared storage or moderation service is configured.

## Deploy

The project can be deployed as a static site to Vercel or Netlify. `index.html` is the entry point.
