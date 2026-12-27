# Đỗ Minh Đức · Project 2027

[Open portfolio](https://minhduchd-mds.github.io/) · [GitHub profile](https://github.com/minhduchd-mds)

## Structure

- `index.html` lists 16 selected projects and design studies with curated featured items, quick previews, mobile and desktop filters, and accent-insensitive search.
- `portfolio.js` manages search, URL-based filters, navigation, quick previews and email copying.
- Each project directory contains an independent HTML page with a status label, workflow, design rationale and limits. Featured case studies describe public implementation evidence and validation criteria.
- `style.css` contains the shared responsive layout. The CSS drawings and inline SVGs illustrate concepts.

## Preview

Run `python -m http.server 8080 --bind 127.0.0.1` and open http://127.0.0.1:8080/. No build or credentials are required.

## Publishing

GitHub Pages serves the main branch. Only publish approved contact information. Keep private source links, credentials and user data out of this public site.

## Content policy

Labels describe the publicly available evidence: source, release, hosted web app, research or prototype. Illustrations are conceptual, not product screenshots. Do not expose private Figma links, unpublished repository content, credentials or client data. Preserve the existing project URLs and validate relative links when updating the index.

- `thiep-tet-2027/` includes 44 optimized preview images and a static, non-payment demonstration of the supplied card interface. No bank details or real order submission are included.

## OMUI Cloud Editorial preview

The feature branch adopts the Apple-inspired editorial hierarchy, a product-led hero,
five public showcase chapters, and the existing searchable explorer and quick previews.
See [benchmark and design decisions](docs/PROJECT-2027-BENCHMARK.md).
Private wearable implementation stays private; illustrative diagrams are labeled.

For local browser QA with Playwright installed, start a local static server on 8769,
then run `PREVIEW_URL=http://127.0.0.1:8769/ node tests/preview-check.cjs`.
Use `CHROMIUM_PATH` for an already installed Chromium binary if necessary.
