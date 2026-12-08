# For Aarchisha ❤️  (proposal website)

## Run it
1. Keep `index.html`, `style.css` and `script.js` in the same folder.
2. Double-click `index.html`. It opens in your browser. No install needed (be online once so the fonts load).

## Send it to her as a link
- Easiest: go to https://app.netlify.com/drop and drag this whole folder in. You get a link to text her.
- Or: upload the folder to a GitHub repo and turn on GitHub Pages.

## Music (optional)
Put an mp3 named `music.mp3` in this folder. A small ♪ button appears top-right (browsers only allow music after a tap, so she starts it herself). No file means the button hides itself.

## Edit it
- Opening text: `index.html`, section 1.
- Typed message: the `data-text` attribute in section 2.
- Card messages: the `.back` spans in section 3.
- Colours and fonts: top of `style.css`.
- NO button behaviour and typing speed: top of `script.js`.

## How the NO button works
On desktop it hops away when the cursor touches it; on mobile it hops away when tapped. After 5 tries it stays put, and clicking it shows the kind "no pressure" message.
