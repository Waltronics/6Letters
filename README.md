# Six Strike — prototype v1

A six-letter, six-attempt streak game in HTML, CSS and vanilla ES5 JavaScript. No libraries, servers, API keys, advertising, or network requests are needed for play.

## Quick test
Open `index.html` on a desktop browser. To test the PWA locally, run `python3 -m http.server 8000` in this folder and open http://localhost:8000. Service workers require HTTPS or localhost. A separate self-contained HTML file is provided alongside the project ZIP for quick desktop testing.

## Install on iPhone for free
1. Create a public GitHub repository (e.g. `six-strike`). Upload the contents of this folder, not the folder itself. Keep the dictionary licence in the repository.
2. Under Settings > Pages, select Deploy from a branch, `main`, `/ (root)`, and Save.
3. Open the published HTTPS URL in Safari on your iPhone. Let it load fully once.
4. Tap Share (or the page menu, then Share), Add to Home Screen, enable Open as Web App, and tap Add.
5. Launch the icon while online once; after the service worker caches the assets, test in Airplane Mode. Offline storage may be cleared by iOS or the user.

GitHub Pages on a free account requires a public repository. This is suitable for this non-commercial prototype; choose appropriate hosting for a commercial release. No deployment has been performed for you.

## Gameplay
One point per correctly guessed word. Six guesses per word; a wrong dictionary word does not consume an attempt. Green = exact position, orange = present elsewhere, grey = absent/excess duplicate. Correct letters are allocated before misplaced ones. On a win, fireworks and a Next Word button continue the streak. On loss, the answer is revealed and the menu returns automatically. Local storage saves best streak, last streak, current game and audio preference on this device. Back returns to the menu and allows resuming. The Play Now button starts a new streak. The keyboard also accepts physical keyboard input.

## Source files
- `index.html`: menu, board, controls, markup
- `style.css`: mobile-first visual styles and animations
- `game.js`: game rules, scoring, effects, sound and local persistence
- `words.js`: 7,985 accepted guesses, 609 familiar answers
- `sw.js`, `manifest.webmanifest`, icons: installable offline web app
- `DICTIONARY-LICENSE.txt`: bundled SCOWL/Hunspell notices

## Dictionary / haptics limitations
Cambridge Dictionary data requires a suitable licence; this build instead uses the locally available SCOWL-derived US Hunspell word list, validated inflected forms from a frequency corpus, and selected British spellings. It is not an authoritative Cambridge or UK-only list. The answer pool is manually selected, not exhaustively editorially reviewed. For publication, refine the dictionary, including offensive words and UK spelling conventions, or license Cambridge data at https://dictionary.cambridge.org/license.html.

Sound is generated on-device via Web Audio. `navigator.vibrate` provides tactile feedback where supported, but iPhone Safari does not implement this API. True programmable iPhone haptics require a native wrapper/bridge (e.g. Capacitor plus native haptics or Swift Core Haptics). The game itself is ES5 syntax; PWA/browser features use modern web APIs. Reduced-motion system preferences suppress particle effects and minimise motion. No user data is transmitted. For updates, change the cache version in `sw.js`.
