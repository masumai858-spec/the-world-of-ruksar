# The World of Ruksar 🎀

A responsive, seven-route romantic mini-site built with React, Vite, React Router, Framer Motion and Lucide icons. It has no backend, login, paid API or server dependency.

## Run locally

1. Install Node.js 18+ (Node 20+ recommended).
2. Open this project folder in a terminal.
3. Run:

   ```bash
   npm install
   npm run dev
   ```

4. Open the local URL printed by Vite (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview
```

The production site is generated in `dist/`.

## Pages

- `/` — Welcome
- `/letter` — Editable letter
- `/special` — 12 reveal cards
- `/memories` — Multi-photo uploader, editable captions and lightbox
- `/story` — Editable relationship timeline
- `/quiz` — Five-question interactive quiz
- `/question` — Three respectful response choices

## Personalize before sharing

- Edit the default apology letter in `src/main.jsx` (`defaultLetter`). The visitor can also edit it in the page; edits are saved in that browser.
- Edit the twelve reasons in the `reasons` array.
- Edit the quiz wording and answers in the `questions` array.
- Edit the starter timeline in `emptyTimeline`. Replace the starter prompts with real dates and memories only when you know them.
- Add your own photos in Our Memories. Photos are saved as browser-local data and are not uploaded to a server.

**Local storage note:** Letter edits, timeline edits, captions and uploaded photos are stored in the current browser's local storage. They may not transfer to another device or browser. Clearing browser site data can remove them. Photo uploads can use substantial local storage, so keep original copies elsewhere.

## Deploy free

### Netlify
1. Push the project to a Git repository or upload the project folder to Netlify.
2. Set build command to `npm run build` and publish directory to `dist` (already configured in `netlify.toml`).
3. Deploy. The redirect rule in `netlify.toml` sends deep links back to `index.html`, so React Router routes work on refresh.

### Vercel
1. Import the repository in Vercel.
2. Framework preset: Vite; build command: `npm run build`; output directory: `dist`.
3. Deploy. `vercel.json` includes a rewrite for client-side routes.

## Notes

- The app uses Google Fonts via CSS import; if offline, system fallback fonts are used.
- No real relationship events are asserted. Timeline entries are intentionally editable starter prompts.
- The three final choices remain equally available; none is hidden, disabled or manipulated.
