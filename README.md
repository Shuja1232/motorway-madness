# Motorway Madness — offline single-player copy

This repository holds a standalone single-player copy of the Motorway Madness web
game (Lahore to Islamabad on the M-2). It is the original game with the hostname
lock and the live server parts removed. Accounts, leaderboards and multiplayer
rooms do not work. Money, cars, upgrades, M-TAG, fuel, best times and challans
are saved in the browser with `localStorage`.

Everything the game needs is inside `rebuild/`.

## Run locally

```
npx http-server rebuild -p 8080
```

Then open <http://localhost:8080/> on a computer.
Open <http://localhost:8080/?phone=1> to force the phone layout.
The game also switches to the phone layout by itself on phones and tablets.

## Publish with GitHub Pages

1. Create an empty repository on GitHub and push this project to its `main`
   branch.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Push to `main`. The workflow `.github/workflows/deploy-pages.yml` uploads
   `rebuild/` and deploys it. You can also run the workflow by hand from the
   **Actions** tab.
5. Wait for the workflow to finish. The game is at
   `https://<user>.github.io/<repo>/` and the phone layout is at
   `https://<user>.github.io/<repo>/?phone=1`.

All paths in `rebuild/` are relative, so the site works at the `/<repo>/`
subpath as well as at a domain root.

## Repository layout

- `rebuild/` — the static site that GitHub Pages publishes (about 165 MB).
- `.github/workflows/deploy-pages.yml` — GitHub Pages workflow for pushes to
  `main`.
- `game/` — local analysis files only. Git ignores it and it is never
  published.

## Notes

- The site is about 165 MB in 228 files. The largest file is 4.7 MB. That is
  under the 100 MB GitHub file limit and the 1 GB GitHub Pages site limit, but
  the first push takes time.
- The site uses no cookies and makes no network calls after the page files are
  loaded. Everything is served from the same folder.
