# 815 ThreadRippers

Website for the 815 ThreadRippers hackathon collective.

It's a fully static site: plain HTML, CSS and JS in `public/`, with no build step, no database and no frontend framework.

## Preview locally (optional)

You don't need npm to publish the site. To preview it on your own computer:

```bash
npm install
npm run dev
```

Open http://localhost:8150. The small Express server in `server.js` is only for local preview. It serves `public/` with the same security headers used on Vercel.

## Editing content

- **Events:** these are in `public/index.html` under `#events`. To add one, copy an `<article class="event">` block.
  `data-date="YYYY-MM-DD"` hides the event automatically after that date. The tag class sets the label color:
  `tag-hackathon`, `tag-workshop` or `tag-meetup`.
- **Copy and mission text:** `public/index.html`
- **Colors and fonts:** CSS variables at the top of `public/css/style.css`

## Deploying

Any static host works: GitHub Pages, Vercel, Netlify, Cloudflare Pages, or plain nginx. Publish the `public/` folder.
All paths in the HTML are relative, so the site also works from a subfolder such as `username.github.io/threadrippers-815/`.

- **GitHub Pages:** `.github/workflows/pages.yml` publishes `public/` on every push to `main`. One-time setup: in the repo go to
  **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
  GitHub Pages can't send custom headers, so the security headers from `vercel.json` don't apply there.

- **Vercel:** `vercel.json` already sets `public/` as the output folder and adds the security headers.
- **Other hosts:** copy the headers from `vercel.json` into that host's header config. The Content-Security-Policy blocks
  inline `<script>` and `style=""`, so keep all styling in `style.css` and all scripts in `js/`.
