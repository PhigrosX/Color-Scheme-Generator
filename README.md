# Color Scheme Generator

A tiny web app that generates color palettes from a base color using TheColorAPI. Pick a color, choose a scheme mode, and instantly see five matching swatches with their HEX codes.

## Features

- Pick any base color with the native color picker
- Choose a scheme mode (monochrome, analogic, complement, triad, quad, etc.)
- Fetches a 5-color scheme from TheColorAPI
- Renders visual color blocks and shows their HEX values
- Zero framework, built with Vite + vanilla HTML/CSS/JS

## Tech Stack

- HTML5, CSS3, JavaScript (ES Modules)
- Vite (dev server and build)
- TheColorAPI (public color scheme API)

## Getting Started

Prerequisites:

- Node.js 18+ and npm

Install dependencies and start the dev server:

```bash
npm install
npm run dev   # or: npm start
```

Build for production and preview locally:

```bash
npm run build
npm run preview
```

By default Vite serves on http://localhost:5173 (port may vary; check the terminal output).

## Usage

1. Open the app in the browser.
2. Pick a base color from the color input.
3. Choose a scheme mode from the dropdown.
4. Click “Get color scheme”.
5. Five color blocks will render in the main area, and their HEX values appear in the footer.

## How It Works

- On form submit, the app reads the color and mode from the form (via `FormData`).
- The color’s leading `#` is removed (`slice(1)`) to match the API spec.
- It requests: `https://www.thecolorapi.com/scheme?hex=<HEX>&mode=<MODE>&count=5`.
- In `render(colors)`, it creates five `.color-item` divs and sets each `div.style.backgroundColor = color.hex.value`.
- It also appends the hex strings to the footer as `.footer-item` elements.

## API

Endpoint:

```
GET https://www.thecolorapi.com/scheme?hex=<HEX>&mode=<MODE>&count=5
```

Parameters:

- `hex`: six-character hex string without `#` (e.g., `ff0000`)
- `mode`: one of `monochrome`, `monochrome-dark`, `monochrome-light`, `analogic`, `complement`, `analogic-complement`, `triad`, `quad`
- `count`: number of colors to return (default used here is 5)

Example:

```
https://www.thecolorapi.com/scheme?hex=ff0000&mode=triad&count=5
```

## Project Structure

```
index.html      # Markup and form (color input + mode select)
index.css       # Layout and styling for header/main/footer/color blocks
index.js        # Fetching API + DOM rendering logic
vite.config.js  # Vite configuration
package.json    # Scripts (dev/build/preview)
```

## Customize

- Change the number of colors by editing `count` in `index.js` and adapting layout if needed.
- Tweak sizes and spacing in `index.css` (e.g., `.color-item` height).
- Add UX niceties like “click to copy HEX” or tooltips.

## Troubleshooting

- No colors render: check the browser console for errors and the Network tab for a successful API response.
- Invisible blocks: ensure `.color-item { flex: 1; height: 414px; }` and that `#color-box` is `display: flex;`.
- CSS not applied: confirm `index.css` is loading (status 200 in Network tab) and selectors match your HTML.

## Credits

- Data from TheColorAPI: https://www.thecolorapi.com/
- Built as a small learning exercise with Vite.

## License

No license specified. Add a license if you plan to distribute or reuse this code.

