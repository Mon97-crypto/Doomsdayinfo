# Doomsday Briefing

A fan-made, **non-commercial** learning app that gets friends ready for *Avengers: Doomsday* (India release: 17 December 2026). Available in **English, ಕನ್ನಡ and తెలుగు**.

> Not affiliated with or endorsed by Marvel Studios or Disney. All characters and names belong to their owners. Spoiler-free: only what earlier films and official trailers showed.

## What's inside

| Page | What you do there |
| --- | --- |
| **Home** | Countdown to release, readiness score, quick facts, theatre tips |
| **Academy** | 6 two-minute lessons (Multiverse 101, Doctor Doom, the two Avengers teams, the newcomers, Wakanda/Asgard, Comics 101), each with a checkpoint question |
| **Multiverse lab** | Drag universes into each other to trigger an incursion; slide through the Loki series to see the Sacred Timeline break |
| **Timeline** | The 11 films/shows that lead into Doomsday, filterable by how essential they are |
| **Characters** | 28 confirmed characters with powers, history, connections and a head-to-head compare tool |
| **Connections** | Interactive relationship map: tap anyone to light up family, friends and enemies |
| **Practice** | Flashcards (spaced "got it / again" deck), a 5- or 15-question quiz with explanations, and a searchable glossary |
| **Watch plan** | Tell it how many hours you have and it builds a catch-up plan; tick off what you've seen |

Progress (lessons, quiz best, flashcards, watchlist, language) is saved in each visitor's own browser via `localStorage`. There is no backend and no tracking.

## Run it locally

```bash
npm install
```

```bash
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

## Deploy to Vercel

The repo is ready for Vercel: `vercel.json` sets the Vite build, the `dist` output folder and a rewrite so deep links like `/characters` work on refresh.

**Option A: from the Vercel website (easiest)**

1. Go to [vercel.com/new](https://vercel.com/new) and sign in with GitHub.
2. Import the `Doomsdayinfo` repository (pick the branch with this code, or merge it into `main` first).
3. Leave the detected settings as they are (Framework: Vite, Build: `npm run build`, Output: `dist`) and click **Deploy**.
4. Share the `*.vercel.app` link with your friends.

**Option B: from your terminal**

```bash
npx vercel
```

```bash
npx vercel --prod
```

## Project structure

```
src/
  data.js            language-neutral data: characters, stats, relationships, timeline, watchlist, quiz answers
  content/en.js      all English text
  content/kn.js      all Kannada text   (same shape as en.js)
  content/te.js      all Telugu text    (same shape as en.js)
  i18n.jsx           language switcher (remembers the choice)
  store.js           tiny localStorage-backed state hook
  progress.js        readiness score
  components/        header, countdown, armoured mask, progress ring, avatar
  pages/             one file per page
  styles.css         the whole look
```

**Fixing a translation:** edit the matching string in `src/content/kn.js` or `src/content/te.js`. Every language file has the same keys in the same order, and quiz/lesson answers are stored once in `data.js`, so keep the option order the same as in `en.js`.

## Extra build

`npm run build:embed` makes a copy in `dist-embed/` that uses relative paths and in-memory routing, for hosting inside an iframe (for example a Claude artifact link). You don't need it for Vercel.
