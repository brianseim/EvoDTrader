# EvoD Trader site — setup

The site lives in [`docs/`](docs/) and is published with GitHub Pages from
the `main` branch. Everything in this file is done once; after that,
editing the site is just editing `docs/assets/indicators.js`.

- **Repository:** `brianseim/RangeBacktester`
- **Default URL:** `https://brianseim.github.io/RangeBacktester/`
- **Target domain:** `trader.evod.me`

---

## 1. Merge the site branch

Pages can only deploy from a branch that exists on GitHub. Merge the
`evod-trader-site` pull request into `main` first.

If you want to see it live *before* merging, you can point Pages at the
branch directly (step 2, choosing `evod-trader-site` instead of `main`)
and switch it to `main` after the merge.

## 2. Turn Pages on

In the repository on GitHub:

1. **Settings → Pages**
2. **Source:** `Deploy from a branch`
3. **Branch:** `main`, folder `/docs`
4. **Save**

The first build takes a minute or two. When it finishes the page shows a
live link. Confirm the site works at
`https://brianseim.github.io/RangeBacktester/` before touching DNS —
if something is broken, you want to know now, while there's only one
variable in play.

## 3. Point DNS at GitHub

`trader.evod.me` is a subdomain, so this is a single `CNAME` record. At
whatever host runs DNS for `evod.me`:

| Field | Value |
|---|---|
| Type | `CNAME` |
| Name / Host | `trader` |
| Value / Target | `brianseim.github.io` |
| TTL | default, or 300 while testing |

Three things that trip people up here:

- The target is `brianseim.github.io` — **the account domain, with no
  repository path and no trailing slash.** Not
  `brianseim.github.io/RangeBacktester`.
- The host field is usually just `trader`, not the full
  `trader.evod.me`. Some providers want the full name. Check how existing
  records on the zone are written and match them.
- Do **not** use an `A` record. Those are for apex domains like
  `evod.me` itself.

Verify from a terminal once it propagates:

```powershell
nslookup trader.evod.me
```

You want it resolving to `brianseim.github.io`. Propagation is usually
minutes, occasionally an hour.

## 4. Tell GitHub about the domain

Back in **Settings → Pages → Custom domain**, enter `trader.evod.me` and
save. GitHub runs a DNS check — a green tick means it sees the record.

The repository already contains [`docs/CNAME`](docs/CNAME) holding
`trader.evod.me`, which is what actually binds the domain at build time.
Entering it in the UI triggers verification and keeps the two in sync.
**Don't delete that file** — removing it unsets the custom domain on the
next build.

## 5. Enforce HTTPS

Once the DNS check passes, GitHub provisions a Let's Encrypt certificate.
This can take up to an hour and the **Enforce HTTPS** checkbox stays
greyed out until it's ready. Tick it when it becomes available.

If it's still greyed out after an hour: remove the custom domain, save,
re-add it, save. That re-triggers provisioning and clears most stuck
certificates.

---

## Editing the site afterwards

### Adding or changing an indicator

Everything the page lists comes from
[`docs/assets/indicators.js`](docs/assets/indicators.js). Copy an existing
block, change the fields, commit. No build step, no dependencies — the
page reads the array at load.

The fields are documented at the top of that file. Two worth calling out:

- `tradingview` — **leave it as `""` until the script is actually
  published.** An empty string hides the "View on TradingView" button, and
  the card shows its status chip instead. Fill it in and the button
  appears.
- `status` — `"published"`, `"private"` or `"wip"`. This drives the chip
  colour. Every indicator currently ships as `"private"`, since none of
  them have public TradingView URLs yet.

### Local preview

```powershell
python -m http.server 8787 --directory docs
```

Then open `http://127.0.0.1:8787`. Opening `index.html` as a `file://`
URL will show the styling but **not** the indicator cards — browsers
block the script loads.

---

## Notes

- `docs/.nojekyll` disables Jekyll processing. The site is plain static
  files, so Jekyll adds nothing but build time.
- `docs/404.html` uses absolute asset paths (`/assets/style.css`). That is
  correct once `trader.evod.me` serves the site from its root. On the
  default `github.io/RangeBacktester/` URL the 404 page will render
  unstyled — expected, and it fixes itself when the domain goes live.
- The site is public the moment Pages is enabled, even though the
  repository's scripts aren't published on TradingView. Nothing on the
  page claims otherwise; cards show "Not yet published" until you add a
  URL.
