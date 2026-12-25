# haixuan-art

Website for the artist Hải Xuân. Plain HTML, CSS and JavaScript: open `index.html` to see it.

Pushing to `main` deploys to Neocities (`.github/workflows/deploy.yml`, needs the `NEOCITIES_API_TOKEN` repository secret, using the key of this site and not another one).

## Change things

- **Titles, sizes, years, materials, wall colours, order of the paintings:** `js/works.js`
- **Exhibition name, dates, venue:** the `EXHIBITION` block at the top of `js/works.js`. While it is `null`, the site says the details are coming.
- **Bio, press, contact:** `index.html`. Each text is there twice, in `class="vi"` and `class="en"`.
- **Pictures:** `assets/works/`. Each painting has three sizes: `name.webp` (long side up to 2000 px), `name-m.webp` (1000), `name-s.webp` (420).

Link straight to English with `?lang=en`.

## To confirm with Hải Xuân

- Titles are placeholders. All sizes are estimates from the photo proportions.
- Hoa 8 was turned to landscape because the signature and "2025" read upright that way.
- Hoa 7 (Buddha) needs a photo of the original canvas.
- The line "Hải là biển, Xuân là mùa xuân" explains her name as sea and spring.
- The phone number, the shortened quote, and the "first in Vietnam" credit from Dân Sinh (2017).
