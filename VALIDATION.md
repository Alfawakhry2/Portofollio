# Change and validation notes

## Delivered changes

- Rebuilt the page around a warm ivory, forest green, and terracotta palette, with serif headings, restrained details, and a personal portrait.
- Updated the professional summary, experience timeline, education, technical skills, and project contributions using the supplied CV.
- Added EEC Group, Route Academy mentoring, Route Academy training, and Itqan CRM. Corrected Go Grow employment dates.
- Presented seven selected projects, with four filters and five detailed company/client contribution summaries. Learning projects retain their original GitHub links.
- Replaced the broken CV download reference with the supplied file.
- Replaced the simulated contact submission with actual email, telephone, and WhatsApp links.
- Removed the full-screen loading overlay, the extra 1-second waiting period, typing loop, repeated scroll handlers, animation library, Bootstrap, icon fonts, and remote font downloads.
- Added mobile navigation, a skip link, keyboard focus styles, native project dialogs, live filter/copy announcements, reduced-motion support, and print styles.

## Measured asset comparison

| Measure | Original | Delivered |
| --- | ---: | ---: |
| Unique images referenced by the page | 4,225,475 bytes | 343,500 bytes |
| Image byte reduction | — | 91.9% |
| Artificial loading wait after the load event | 1,000 ms + 500 ms fade | None |
| Third-party runtime scripts, styles, or fonts | Present | None |

The image figure compares local source file sizes, not measured network transfer times or Core Web Vitals. The portrait is prioritized; the remaining images use native lazy loading. PDF files are downloaded only when their links are opened.

## Checks completed

- JavaScript syntax validation.
- Unique element IDs, valid fragment targets, and existing local asset/document paths.
- Byte-for-byte HTTP delivery of the HTML and all eleven referenced local files.
- Exact image width/height attributes, descriptive alternatives, and image loading attributes.
- SHA-256 comparison confirming the CV and certificate PDFs were copied unchanged.
- Unit-level interaction checks using a minimal DOM shim: all four filter states, five case-study contents, modal open/close state, close-event focus restoration, outside-click handler, mobile menu state, Escape handler, clipboard success/fallback, active navigation logic, and current year.
- Static checks for responsive rules, reduced-motion handling, visible focus styles, and balanced CSS blocks.

## Limits of verification

No live browser rendering, mobile screenshots, Lighthouse scores, or external GitHub/LinkedIn destination checks were completed. Browser preview access was unavailable, and automatic review rejected an alternate browser installation as a workaround to the browser restriction. No such workaround was used to complete verification. The responsive layouts and print stylesheet are implemented but require visual review in a browser before public deployment.
