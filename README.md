# Banker

Investment banking technicals from zero to Superday. Nine modules, 55 lessons, 144 interview questions, six live sandboxes, a printable cheat sheet with nearly 1,000 items, and a library of 100 vetted outside resources. Live at https://hellomate2.github.io/banker/. Everything runs in the browser and progress is saved to localStorage.

## Use it

The built app is one self-contained file: `dist/index.html`. Double-click it, or host it anywhere static (GitHub Pages, Netlify, an S3 bucket). It needs internet only for the Inter and JetBrains Mono fonts; without it the app falls back to system fonts.

## Develop

```bash
npm install
```

```bash
npm run dev
```

```bash
npm run build
```

`npm run build` typechecks first, then writes `dist/index.html`.

## Where things live

| Path | What |
| --- | --- |
| `src/types.ts` | Content schema (lessons, questions, cheat sheet items) and the inline markup syntax |
| `src/data/module1.ts` ... `module6.ts` | All lesson content, question banks, cheat sheets and sources |
| `src/sandboxes/` | The six calculators: 3-statement, EV bridge + TSM, football field, DCF, accretion/dilution, paper LBO |
| `src/components/` | Lesson page, question cards, cheat sheet, sandbox lab |
| `src/lib/storage.ts` | Progress, ratings and the error log (localStorage key `banker:v1`) |
| `scripts/style-check.sh` | Flags em dashes, curly quotes and double hyphens in content files |

## Deploy to GitHub Pages

Build, then publish `dist/index.html` as the site's `index.html` (for example on a `gh-pages` branch, or by copying it into a `docs/` folder and pointing Pages at `docs/`). Routing uses the URL hash, so no server config is needed.
