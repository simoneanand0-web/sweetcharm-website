# Sweetcharm inspiration site

A responsive, static inspiration site with searchable collections and practical guides for gifts, room décor, and jewellery.

## Link Pinterest Pins to Sweetcharm

Once the changes are live, add the matching guide URL in the Pin's destination link field.

| Pin title | Destination |
| --- | --- |
| 5 thoughtful gifts that feel personal | https://sweetcharm-website.vercel.app/guides/thoughtful-gifts/ |
| 5 last-minute gifts on a small budget | https://sweetcharm-website.vercel.app/guides/last-minute-gifts/ |
| 5 cosy room ideas for a small space | https://sweetcharm-website.vercel.app/guides/cosy-room-decor/ |
| 5 ways to style everyday jewellery | https://sweetcharm-website.vercel.app/guides/everyday-jewellery/ |

Open each destination on a phone before publishing its Pin. Use Pinterest's outbound clicks metric, where available, to compare which Pins send people to the site.

## Guide images

The WebP files in `guides/images/` are panels from two images created with the built-in ImageGen tool.

> Create one landscape editorial triptych photograph for Sweetcharm, a cosy lifestyle guides website. In three EXACTLY equal vertical panels edge-to-edge without gutters, no labels or text. LEFT third: rose and cream ribbon wrapped gift boxes and handwritten blank note on pink linen. CENTER third: warm inviting small room corner with table lamp, rust throw, book and leafy plant. RIGHT third: antique gold hoops, pendant and small ring arranged on lilac fabric. Precise boundaries at thirds, each panel fills its third to all edges with its own scene, focus centered vertically in each third. Tactile natural book-magazine photography, soft warm direct window light, carefully styled, rich muted burgundy, powder pink, warm cream and plum, no people, no logos, no letters, no watermark.

> Photorealistic editorial still-life contact sheet for the Sweetcharm thoughtful gifts website, four perfectly equal square quadrants of a square image, straight vertical and horizontal division at EXACT halfway, clean edge-to-edge no gutters. UPPER LEFT: a kraft gift box with floral tissue enclosing a mug, a packet of tea and a soft pink knitted cloth, attractively composed from overhead. UPPER RIGHT: three small square printed instant snapshots of a picnic landscape and flowers, stacked with burgundy ribbon and a cream note card, no human faces. LOWER LEFT: a paperback book opened with a handmade pale blush floral paper bookmark and scissors resting nearby. LOWER RIGHT: a handmade envelope with six colourful paint swatch style cards and a small ribbon, on cream linen. Sophisticated colour palette of cream, rust, wine and blush. Warm, natural light, realistic textures, no text, trademarks, logos or watermarks.

## Run locally in VS Code

1. Open this `sweetcharm-website` folder in VS Code.
2. Choose **Terminal → New Terminal**.
3. Run:

   ```powershell
   py -m http.server 8000
   ```

4. Open `http://localhost:8000` in your browser.

Stop the local server with **Ctrl+C** in the terminal.

## Publish with GitHub Pages

After this website is in its own `sweetcharm-website` repository:

1. Open the repository on GitHub and choose **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select branch **main**, folder **/(root)**, then choose **Save**.
4. After the Pages build finishes, the site will be available at the URL GitHub shows on that page.

## Deploy to Vercel

This is a static website with no package installation or build step.

1. Push this project to its own GitHub repository.
2. In Vercel, choose **Add New → Project** and import the `sweetcharm-website` repository.
3. Leave **Root Directory** at the repository root.
4. Select **Other** as the framework preset, leave the build command blank, and set the output directory to `.`.
5. Select **Deploy**.

Collection dialogs show a direct Pinterest link when their card has a verified `data-board-url` in `index.html`.
