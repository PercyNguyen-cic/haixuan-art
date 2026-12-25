# haixuan-art

Website for the artist Hải Xuân. Plain HTML, CSS and JavaScript: open `index.html` to see it.

Pushing to `main` deploys to Neocities (`.github/workflows/deploy.yml`, needs the `NEOCITIES_API_TOKEN` repository secret, using the key of this site and not another one).

## Change things

- **Titles, sizes, years, materials, wall colours, order of the paintings:** `js/works.js`
- **Exhibition name, dates, venue:** the `EXHIBITION` block at the top of `js/works.js`. While it is `null`, the site says only "Triển lãm cá nhân 2027" and that details are coming.
- **Bio, press, contact:** `index.html`. Each text is there twice, in `class="vi"` and `class="en"`.
- **Pictures:** `assets/works/`. Each painting has two sizes: `name.webp` (long side up to 2000 px) and `name-m.webp` (1000), `name-s.webp` (420).

Link straight to English with `?lang=en`.

- **Biography timeline:** the `credits` section of `index.html`, one `<article class="era">` per period. `data-art` picks the paintings that drift past; they are there for mood and are not dated.
- **Round close-ups:** `STRANDS` and `SCATTER` at the bottom of `js/works.js`.
- **Animations:** `js/motion.js` and `css/motion.css`. Visitors can switch motion off in the footer, and it starts off for anyone whose device asks for less motion.
- **Music:** `assets/music.mp3`, an original piece made for this site. Replace the file to change it; the volume is at the top of `js/sound.js`.
- **Opening picture:** `assets/hai-xuan-cut.webp` is her photo with the room behind her removed. The beads around the moon are `RING` in `js/works.js`.
- **Her red:** `#ef4e50`, set in `css/style.css`, on the sections in `index.html`, and on Hoa 8 in `js/works.js`.

## To confirm with Hải Xuân

- Titles are placeholders. All sizes are estimates from the photo proportions.
- Hoa 8 was turned to landscape because the signature and "2025" read upright that way.
- Her biography said 2026 for the next solo exhibition. The site says 2027, and the last period reads "2025 – 2027".
- 2004, 2009 and 2024 were added to her timeline from press articles.
- The English is a translation of her Vietnamese text.
- Hoa 7 (Buddha) needs a photo of the original canvas.
- The line "Hải là biển, Xuân là mùa xuân" explains her name as sea and spring.
- The phone number, the shortened quote, and the "first in Vietnam" credit from Dân Sinh (2017).
