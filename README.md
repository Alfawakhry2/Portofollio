# Ahmed Taha Mansour — Portfolio

A fast, self-contained portfolio for Ahmed Taha Mansour, based on the included CV.

## Open locally

Open `index.html` directly in a modern browser. All styles, scripts, images, and documents are local. No package installation, build step, account, or API key is required.

For a local HTTP preview, from this directory run:

```sh
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Deploy

Upload this directory's contents to a static host, or put them at the root of a GitHub Pages repository. Keep the `css`, `js`, `images`, and `cv` directories next to `index.html`. No server-side runtime is required.

## Edit

- `index.html`: biography, experience, contact links, project summaries, education, and certificate.
- `css/style.css`: responsive layout, typography, and the ivory / forest green / terracotta palette. Theme values are in `:root`.
- `js/main.js`: project details, project filters, accessible mobile navigation, email copy, and active navigation state.
- `images/`: resized WebP images and the SVG favicon.
- `cv/`: the original CV and Route Academy certificate, copied without modification.

## Content

Experience dates, roles, education, skills, and project contributions follow the supplied CV. Company and client projects have contribution summaries instead of placeholder demo or repository links. The two learning projects retain their original GitHub URLs. External project availability is controlled by their owners.

The contact section uses real email, telephone, and WhatsApp links. There is no contact form or simulated message submission. Clipboard copying needs a browser that permits clipboard access; if it is unavailable, the address is shown for manual copying.

## Performance and accessibility

- No loading overlay, artificial delay, typing loop, third-party scripts, remote fonts, icon font, or runtime framework.
- The page renders its content immediately; JavaScript progressively enables filters and detailed project dialogs.
- Images below the hero use native lazy loading. All images have explicit dimensions; the portrait is preloaded with high fetch priority.
- System fonts avoid font downloads and font swapping.
- Native dialogs, keyboard navigation, skip link, live announcements, visible focus states, and reduced-motion support.
- Responsive rules cover small screens from 320px. A print stylesheet provides a print/PDF layout.

## Validation scope

JavaScript syntax, content consistency, local file references, fragment targets, image dimensions, and functional interaction logic were checked. Source images were inspected and the supplied CV was read. Live browser rendering and device screenshots could not be verified in the build environment. Review the final page on desktop and mobile before public deployment.

## Before putting it on a public domain

Set `og:url` and an absolute `og:image` when the deployment URL is known, if social link previews are desired. No domain is invented in this version. Keep the CV and portfolio in sync as experience changes.
