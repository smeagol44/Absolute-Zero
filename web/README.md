# Absolute Zero website

The [static site](../docs/) runs from the repository path or the root of
`absolute-zero.cc`. It needs no build, accounts, API keys or server code.
All artwork and fonts are local. Publish only `docs/`. The production entry
point requests the public [Atlas VIII catalog](../MANIFEST.md) anonymously.
It never needs repository credentials.

## Local review

From the repository root with Node.js 22 or newer, run

```sh
node --test web/*.test.mjs
node web/preview.mjs
```

Open `Absolute-Zero-Preview.html` directly in a browser. The generator
accepts an alternate output path, refuses to overwrite an existing file
and refuses to write inside `docs/`. It embeds the same site, fonts,
licenses, artwork and catalog reader. Only this copy includes the simulated
transport and preview controls. Its policy blocks network requests. Clicking
a download displays the example filename. No real files are supplied.

Choose **Preview · Sample data** to switch between the full catalog,
individual products, a missing platform, an unidentified device, incompatible
movie formats, an empty catalog or an outage with and without saved data.
Try **Retry** to simulate recovery. Check both languages, a narrow window,
keyboard navigation, the system reduced-motion preference and the snow
toggle. Check that only the current application and optional packages are
offered, including after a failed refresh.

For the production behavior, serve `docs/` over HTTP locally. The browser
will request the public catalog. Expect an unavailable state while the
repository is private or before publication. Never insert credentials to
make this test pass.

## Features and About

Keep both languages together in `docs/features.js`. Each topic has an
interactive example and a list of expandable entries. **All features**
searches the two languages together, including the example descriptions.
The drawings in `docs/figures.js` use original geometry and the same
landscape as the header. Do not add game assets, screenshots or character
names. Use the short names MKMSZ and MKT in player-facing text.

Check the tabs with the arrow keys, Home and End. Try changing the import
source, searching for `minimapa` in English, switching languages and
returning to the example. The guide works without a catalog. The previous
project link in About opens `https://mkmszr.cc/` only when selected.

## Download behavior

- Read [schema 1](../catalog.schema.json) and resolve each product’s own
  latest pointer. Archipelago files belong to the current game version.
  Only application, Archipelago world and example files have download links.
  Product histories and integrity metadata stay out of the interface.
  All credits appear locally.
- Validate version, tag, release URL, file metadata and exact asset path
  together. Ignore new products. Reject ambiguous application entries.
  A malformed stream cannot replace an independently valid stream.
- Store each valid stream locally when possible. On refresh failure,
  revalidate and label the saved data before offering it. A valid catalog
  that omits a product clears that product's history. Missing platforms
  never silently fall back to a different binary.
- A Steam Deck browser may identify only as Linux. The platform selector
  always allows a manual choice. Unrecognized devices get a choice first.
  Language and snowfall preferences are stored on the device. There is no
  tracking or media upload.

## GitHub Pages and the custom domain

These are future owner actions. This change does not enable Pages, add a
CNAME, change DNS or publish a release. A Pages site can be public even
when its repository is private. Wait for explicit approval of the website,
public access to the player repository, deployment and DNS changes.
Release publication remains independent.

1. Review the tree and history for public distribution. Confirm the owner
   has approved the artwork, branding and notices. Keep the generated
   `downloads` branch reserved for release metadata.
2. [Verify the domain](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages)
   in the owner's **account Settings → Pages**. Add `absolute-zero.cc`,
   create exactly the TXT record GitHub shows, verify and retain that TXT.
3. After the approved revision is on `main`, open **repository Settings →
   Pages → Build and deployment**. Choose [Deploy from a branch](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site),
   `main`, folder `/docs`, then Save. This publishes the site and future
   merged website changes automatically. If per-deployment approval is
   preferred, select a dedicated approved branch containing the same
   `/docs` tree and advance it only on approval. No custom workflow is needed.
4. In repository **Settings → Pages**, save `absolute-zero.cc` as the custom
   domain before pointing web traffic to it. Branch publishing writes a
   CNAME file. Retain that file in the publishing source on future updates.
5. Follow [GitHub’s current apex-domain instructions](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).
   Use an ALIAS or ANAME at the apex pointing to `smeagol44.github.io` if
   supported. Otherwise use the full current set of GitHub Pages A records
   and optionally their AAAA records. For `www`, use a CNAME directly to
   `smeagol44.github.io` without a path. Avoid wildcards. Preserve unrelated
   records, including mail and verification.
6. Confirm the DNS check and certificate, then enable **Enforce HTTPS**.
   Visit the apex and optional www address signed out. Check both languages,
   fonts and images, the media requirements and an unavailable download. After authorized
   publication, compare each available product and current file against the
   catalog, including an actual downloaded checksum. Verify that a companion
   update leaves game links unchanged.
7. For a site regression, revert the affected website change through review.
   To retire the site, remove DNS records pointing to Pages before removing
   the domain or disabling Pages. Preserve domain verification.

## Visual sources

The Absolute Zero SVG is the unmodified project mark. The title lettering,
optional download illustrations and moonlit sanctuary were created for this
site. The landscape is an original AI-generated image encoded as WebP.
No game captures or extracted resources are used. Local Latin subsets of
[DM Sans](../docs/assets/dm-sans-OFL.txt) and
[Cormorant Garamond](../docs/assets/cormorant-garamond-OFL.txt) include
their SIL Open Font License notices.
