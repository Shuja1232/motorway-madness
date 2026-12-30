# M-2 DRIVE — by SADOGAR (offline single-player copy)

This repository holds a standalone single-player copy of the **M-2 DRIVE** web
game **by SADOGAR** (Lahore to Islamabad on the M-2 Motorway). It is the original
game with the hostname lock and the live server parts removed. Accounts, leaderboards and multiplayer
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

## Vehicle customization

Open **Modify car** in the garage on a computer, phone or tablet. The free
upgrades (engine, gearbox, tyres and brakes, suspension, weight, exhaust) and
looks (paint colours, wheel colours, paint finishes, window tint, spoiler,
underglow) are saved in the browser with `localStorage`. A custom number plate
can be typed in the Looks tab. Save, Change plate and Standard work offline.
**Reset to standard** turns fitted parts off but keeps bought parts.

A new part or look asks for a second tap before it takes money.

Upgrades and looks are stored in `m2.mods`. The custom plate is stored in
`m2.plate`. Cash is stored in `m2.money`. Settings are stored in `m2.cfg`.
Existing saves keep working and are not changed.

## Payments

All payment screens are off in this copy. The switch is `PAY` in
`rebuild/game.js`, near the `PAY` settings:

- `PAY.on` - `false` hides the Support button, the shop payment form and the
  payment request. Set it to `true` to show them again.
- `PAY.recipient` - the number shown to the player. It is `03037801432`. Change
  it here to use a different recipient.
- `PAY.label` and `PAY.name` - the label and account holder name shown with the
  number. `PAY.name` is blank.

The game never moves money and never checks a payment by itself. Payment
checking needs a server, and this copy has no server. Custom number plates are
free offline and do not need a payment.

## Branding

The game is branded **M-2 DRIVE — by SADOGAR**.

- `rebuild/play/logo-m2-drive.svg` — primary logo with dark navy background.
- `rebuild/play/logo-m2-drive-transparent.svg` — clear logo used over scenes.
- `rebuild/play/icon.svg` — square app icon source.
- `rebuild/play/icon-32.png`, `icon-180.png`, `icon-192.png`, `icon-512.png` — favicon, Apple touch icon and PWA icons.
- `rebuild/play/assets/loading-m2-drive.jpg` — loading screen artwork.
- `rebuild/index.html` and `rebuild/play/manifest.webmanifest` — title, meta tags and PWA name.

## Notes

- The site is about 165 MB in 228 files. The largest file is 4.7 MB. That is
  under the 100 MB GitHub file limit and the 1 GB GitHub Pages site limit, but
  the first push takes time.
- The site uses no cookies and makes no network calls after the page files are
  loaded. Everything is served from the same folder.
