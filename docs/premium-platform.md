# Premium agency platform — December 2026

## Architecture and design
The public homepage uses server components for the portfolio, services, systems,
process, FAQ and navigation. Only the project brief requires a client component.
The previous November homepage remains in the codebase for rollback/reference.
The new screen uses original client website captures and the original brand film;
there are no fabricated results, reviews, client numbers or endorsements. Actual
project links and the owner's six-project sequence are preserved.

Responsive image optimization, a single eagerly preloaded hero image, native
on-demand video, local font masters, visible content without client-side
intersection observers, and reduced-motion support keep the experience lean.
Production retains a canonical URL and search indexing; preview builds are noindex.

The contact contract remains Resend-backed. The API verifies browser origin,
bounds the actual request stream, validates fields and refuses obvious honeypot
submissions. The UI preserves input on failure and offers a direct social fallback.
Logs use a request reference and failure category rather than private contact
information. No live production mail or private data were used during local tests.
For stronger delivery guarantees, add a durable, idempotent Studio lead inbox and
a shared server-side rate limit, with staged end-to-end verification before rollout.

## Verify before promotion
- npm test (Node 22.18+ or Node 24)
- npm run lint
- npm run build
- npm audit --omit=dev
- Preview: inspect desktop, tablet and mobile; check all six client links,
  the on-demand film, FAQ keyboard controls, project preview and no horizontal overflow.
- Test delivery to an approved test mailbox and verify the success/failure states.
- Promote only the tested preview and keep previous production deploy as rollback.
