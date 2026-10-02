# 815 ThreadRippers

Website for the 815 ThreadRippers hackathon collective.

It's a fully static site: plain HTML, CSS and JS in `public/`, with no build step, no database and no frontend framework.

## Preview locally

```bash
npm install
npm run dev
```

Open http://localhost:8150. The small Express server in `server.js` is only for local preview. It serves `public/` with the same security headers used in production.

## Editing content

- **Events:** these are in `public/index.html` under `#events`. To add one, copy an `<article class="event">` block.
  `data-date="YYYY-MM-DD"` hides the event automatically after that date. The tag class sets the label color:
  `tag-hackathon`, `tag-workshop` or `tag-meetup`.
  The three events there now are **placeholders** with venue "TBA".
- **Copy and mission text:** `public/index.html`
- **Colors and fonts:** CSS variables at the top of `public/css/style.css`

## Deploying

Any static host works: Vercel, Netlify, GitHub Pages, Cloudflare Pages, or plain nginx. Publish the `public/` folder.

- **Vercel:** `vercel.json` already sets `public/` as the output folder and adds the security headers.
- **Other hosts:** copy the headers from `vercel.json` into that host's header config. The Content-Security-Policy blocks
  inline `<script>` and `style=""`, so keep all styling in `style.css` and all scripts in `js/`.
