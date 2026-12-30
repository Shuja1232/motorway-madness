# Motorway Madness — personal offline build

A browser-based, single-player build of **Motorway Madness**, prepared for personal
use, testing and experimentation. The playable files are in `rebuild/`.

This build is intended to run as a static browser game. It does **not** provide
server-backed accounts, leaderboards or multiplayer rooms. Game progress such
as money, cars, upgrades, M-TAG, fuel, best times and challans is stored in the
browser using `localStorage`.

## Project status and provenance

- Current purpose: personal use and technical testing; this is not being
  presented as an official public release.
- The local entry point imports the bundled `rebuild/game.js` module directly.
  The online loader/authentication flow is not part of this offline build.
- The provenance and redistribution permissions for every code and asset
  component have not yet been fully documented or independently verified.
- Before any public release or redistribution, identify the origin of the
  included code, maps, models, textures, audio and other assets; confirm the
  required permissions; and add accurate credits and license information.
- No project-wide license is granted by this README. Do not assume that
  third-party material may be redistributed or relicensed.

## Run locally

```sh
npx http-server rebuild -p 8080
```

Then open <http://localhost:8080/> in a browser.
Open <http://localhost:8080/?phone=1> to force the phone layout. The game also
switches to the phone layout automatically on phones and tablets.

## Optional GitHub Pages deployment

The repository includes a GitHub Actions workflow that publishes `rebuild/`
when changes are pushed to `main`.

1. In the repository, open **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. Push to `main`, or run the deployment workflow from the **Actions** tab.
4. After the workflow succeeds, the site is available at
   `https://<user>.github.io/<repo>/`; add `?phone=1` to force the phone layout.

**Privacy note:** a GitHub Pages site for a public repository is publicly
accessible. Do not enable public deployment if the build or its assets must
remain private.

All paths in `rebuild/` are relative, so the site is designed to work from a
repository subpath as well as a domain root.

## Repository layout

- `rebuild/` — static browser build published by the Pages workflow.
- `.github/workflows/deploy-pages.yml` — GitHub Pages deployment workflow.
- `game/` — local analysis files, if present; ignored by Git and not published.

## Technical notes

- The game runs in the browser and uses `localStorage` for local progress.
  Clearing browser site data may erase that progress.
- Online accounts, leaderboards and multiplayer rooms are not implemented in
  this offline build.
- The browser needs WebGL 2 and hardware acceleration enabled.
- File counts and total size can change as the project is updated.
