# Torchsnap website

This repository holds the source of <https://torchsnap.app>, the website
of [Torchsnap](https://github.com/jakobwesthoff/torchsnap), the launcher
you drive with the keyboard. The site is one landing page and the
Impressum. It also serves the update feed that installed apps check for
new versions. You'll work here when you change what the site says or
shows.

The documentation at docs.torchsnap.app lives in its own repository,
[torchsnap-docs](https://github.com/jakobwesthoff/torchsnap-docs).

## How the site is built

The site is a static [Astro](https://astro.build) site styled with
[Tailwind CSS](https://tailwindcss.com). It uses no JavaScript framework.
The few things that run in the browser, such as the theme toggle, are
small TypeScript scripts. The site lives in `web/`, and the `justfile` at
the repository root runs every task in there.

`web/src/` is split by concern, so the parts of one section of the page
sit together. `web/src/landing/` holds the sections of the landing page,
such as the hero or the gadget showcase. `web/src/design-system/` holds
what every part shares, such as the colour tokens in `theme.css`.
`web/src/pages/` holds only the routes.

The launcher in the hero isn't a copy of the app's code. It is static
markup drawn to look like the app, showing what the app would show for
its query. When the app's look changes, the preview has to be updated by
hand.

In winter the hero is snowed in, as the app is: in December and January, and
in June and July for visitors south of the equator. `web/src/landing/hero/winter/`
holds that snow. The browser tells the place by the name of its time zone, so
to see the snow in another month, change the date or the time zone of your
system or your browser. The lying snow is pictures painted by the app's code
for this card and this Snappy
([ADR 10](docs/adr/0010-let-snow-lie-and-fall-on-the-hero-in-the-app-s-winter-months.md)), and
[the README next to them](web/src/landing/hero/winter/pictures/README.md)
says how to paint new ones.

All text on the site follows
[docs/copywriting-guide.md](docs/copywriting-guide.md). It describes how
the site sounds and how it talks about Snappy, the owl mascot. We record
decisions as ADRs in `docs/adr/`, and open work as notes in `todos/`, an
[ntropy](https://github.com/jakobwesthoff/ntropy) vault.

## Which branch to work on

torchsnap.app describes the latest Torchsnap release. The branch `main`
holds that version of the site, and every push to it publishes the site.
The branch `next` holds the site for torchsnap's `main`, the version
that isn't released yet. It is checked on every push but never
published.

> [!IMPORTANT]
> Change the site for an unreleased Torchsnap version on `next`. Pushed
> to `main`, it would go live before the version it describes is
> released. Only a correction to the live site goes to `main`, and we
> merge `main` into `next` right after.

## Getting started

Every task in this repository runs through
[`just`](https://github.com/casey/just), and `just --list` shows the
recipes. Besides `just`, you need [Bun](https://bun.sh), which installs
the packages and runs the scripts, and Node.js 26, which runs the Astro
command line tool. With [nvm](https://github.com/nvm-sh/nvm), `nvm install`
reads the version from `.nvmrc` and switches to it.

With these in place, two recipes start the site:

```sh
just install
just dev
```

`just install` installs exactly the package versions in `web/bun.lock`.
`just dev` starts a dev server on <http://localhost:4321>.

The page shows the version of the latest Torchsnap release, so the dev
server downloads that release's `release.json` from GitHub.
`TORCHSNAP_RELEASE_FEED` points it at another URL or at a local file,
for work offline or to try a feed of your own:

```sh
TORCHSNAP_RELEASE_FEED=/path/to/release.json just dev
```

> [!TIP]
> If you want to test how a link to the site previews in a chat or a
> social network, you can put a tunnel in front of the
> dev server. One tool for that is
> [cloudflared](https://github.com/cloudflare/cloudflared):
> `cloudflared tunnel --url http://localhost:4321`. The dev server only
> answers to hosts in `allowedHosts` in `web/astro.config.mjs`, which has
> `.trycloudflare.com` already. For another tool, add its host there.

## Making a change

To change a text, find it in the section's component under
`web/src/landing/`, and follow the copywriting guide.

To change how the site looks overall, start in
`web/src/design-system/`. Its tokens and fonts are copied from the app.

> [!IMPORTANT]
> The site builds from this repository alone. When you need something
> from the app, such as a token, a font or a mascot, copy it in and
> adapt it. Don't import from a torchsnap checkout.

To replace a gadget screenshot, put a light and a dark capture into
`web/src/assets/gadgets/light/` and `dark/` under the same name. Then
cut off their transparent margins:

```sh
just trim-image src/assets/gadgets/light/calculator.png --in-place
```

`just trim-image` runs in `web/`, so give it paths relative to `web/` or
absolute ones. Without `--in-place` it writes a `.trimmed` copy next to
the input, and `--padding 16` keeps a 16 px margin.

Code that runs in the browser lives in a `*.client.ts` module next to its
component, so tests can run it under jsdom. We recommend writing the test
first, especially for a bug. `just test` runs all tests, and
`just test-coverage` shows what is still untested.

## Checking a change

`just fullcycle` runs every check we have. It installs the packages,
checks the formatting, runs the linter and the type checks, runs the
tests and builds the site. The build prints no warning, so fix any new
one. Each step also has its own recipe, such as `just lint` or
`just test`.

After the checks, `just build` and `just preview` serve the built site on
<http://localhost:4321>. Look at both pages in a browser, in the light
and the dark theme.

## The update feed and the download

An installed Torchsnap app checks
`https://torchsnap.app/updates/latest.json` for a new version. Every
Torchsnap release uploads that feed as `release.json`. The build
downloads it from the latest release on GitHub, which skips
prereleases, and serves it unchanged. It also shows the release's
version in the hero, linked to the release notes.

If the download fails, or the file names no stable version, the build
fails. The deployed site, and with it the feed, then stays as it was.

The hero has one download button, and it fits the visitor's system. On
Linux it says "Download for Linux" and leads to
[Installing on Linux](https://docs.torchsnap.app/start/installing-on-linux/)
in the docs, which has the files for every processor. Everywhere else it
says "Download for macOS" and links to `Torchsnap.dmg` of the latest
release through GitHub's `releases/latest/download/` address, so it needs
no change per release. `DownloadButton.astro` in
`web/src/landing/hero/` detects Linux from the browser's user agent.

Feed and version change only when the site is built again. torchsnap's
`just release-publish` starts this repository's deploy workflow after a
stable release for that reason.

## What the build writes

`just build` writes the static site to `web/dist/`: the landing page,
the Impressum, the update feed, the sitemap and everything in
`web/public/`, such as `robots.txt` and the favicons. The sitemap leaves
out the Impressum, which tells search engines not to index it.

Absolute URLs in the output come from `site` in `web/astro.config.mjs`,
which is `https://torchsnap.app`.

## Favicons and the social card

The favicons and `web/public/og.png`, the card that link previews show,
are generated and committed. Regenerate them only when their sources
change, and commit the results:

- `just build-favicon` builds the favicons from
  `web/src/assets/mascots/snappy-original-1024.png`.
- `just build-og` builds the card from `assets/og/snappy-trimmed.png`
  and the Inter fonts in `assets/fonts/`.

Both compress the images with
[oxipng](https://github.com/shssoichiro/oxipng). `build-favicon` fails
without it on your `PATH`, while `build-og` then writes the card
uncompressed.

> [!NOTE]
> A test renders the card and compares it with the committed `og.png`
> pixel by pixel. If an upgrade of satori, the library that renders it,
> fails that test, compare the two cards. The line above the wordmark is
> sized to match the wordmark's width, and `web/tools/build-og.tsx`
> describes how to measure it again.

The docs site has a card of the same design, built in torchsnap-docs. A
design change to one card usually needs the same change in the other.

## Publishing

The site runs on GitHub Pages under the custom domain `torchsnap.app`,
set in the repository's Pages settings. The workflow
`.github/workflows/deploy.yml` runs `just fullcycle` on every push to
`main` or `next`, on pull requests and on manual runs. It publishes
`web/dist/` only from `main`.

At a release, once torchsnap's `just release-publish` has finished,
fast-forward `main` to `next` and push it. That push publishes the
site:

```sh
git checkout main
git merge --ff-only next
git push origin main
git checkout next
```

If the fast-forward fails, a correction on `main` is missing from
`next`. Merge `main` into `next`, push `next`, and fast-forward again.
