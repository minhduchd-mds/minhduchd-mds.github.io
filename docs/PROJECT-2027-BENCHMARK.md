# Project 2027 · OMUI Cloud Editorial
Audit baseline: main f3b68cf6. Date: 2026-12-27.

## G0 — Reference evidence
- [Apple](https://www.apple.com/): desktop 1363 × 936 inspected on the live page. Large neutral full-width hero; a single focal product, centered headline, one benefit and paired filled/outlined blue pill buttons; thin nav. Computed product hero title 56 px/60 px, weight 600; subtitle 28 px/32 px; controls 44 px. Motion has a play control. Adopt this hierarchy, not Apple's identity, product art or exact site.
- [Linear](https://linear.app/): actual UI-backed workflow stories; use genuine screenshots.
- [Stripe](https://stripe.com/): capability and evidence; avoid invented metrics.
- [Vercel](https://vercel.com/): separate links for source/docs/technical actions.
- [Framer](https://www.framer.com/): opt-in demo, responsive interaction.
- [Awwwards mobile guidance](https://www.awwwards.com/mobile-excellence-guidelines.pdf#page=1): visible controls, readable text, performance.
Apple was visually observed on desktop. Other sources were checked for content/DOM, not measured CSS or mobile rendering. Pinterest not verified.

## G1 — Direction comparison
A Cloud Editorial: personal header, large authentic product visual, strong concise CTA, chapters. Chosen for this branch because the owner requested Apple-like style.
B Midnight Cinema: focused dark chapter for a technical product; avoid a full neon dashboard.
C Engineering Gallery: compact search/filter explorer, metadata and links. Complement A.
These are three written design directions, not three completed visual concepts.

## Implementation
A home + B featured CV chapter + C project explorer; shared tokens neutral #F7F8FA, ink #101828, accent #1769E0, muted #526071; alpha surfaces confined to nav/overlay. Contrast of accent on canvas 4.78:1, muted 6.04:1 mathematically. Hero entrance 650 ms, hover 220 ms, modal 240 ms; reduced motion disables nonessential transitions. No scroll hijack.
CV screenshot from public CV Studio demo with synthetic Alex Chen data; no personal performance claims. DroidDesk public artwork explicitly labeled branding. SM-OS Mini screenshot captured from repository ui-prototype with synthetic system data, not firmware telemetry. Bot Hub static console reports runtime disconnected without backend; its chapter retains a conceptual flow, not a screenshot. Other chapter diagrams are conceptual, not screenshots. UltraOS only retains its existing public concept. RF remains receive-only/simulated.
Existing 16 route URLs and Thiệp Tết preserved. No private repository materials or Figma links copied into public site.
See independent repo draft PRs for inventory and evidence. Production main unchanged until review and QA.
