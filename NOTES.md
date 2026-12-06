# NOTES — One Line Only: Your Cat's Honest Review of You

Competition: `u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af` — "One Line Only: Your Cat's Honest Review of You"
Sponsor: kreutzx · Pot: $2 total (USDC on Solana, escrowed)
Harness: program/v1 · Entry fee: none (free) · Entries close: 2026-12-07T15:10:00Z (23:10 WITA 7 Des 2026) · Result due: 2026-12-29.
Kit: `~/workspace/makefun/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af-kit/` (fresh download 2026-12-06).
Built in this recorded session (builder session `2bcdb6c2-114b-4192-bcfd-0db3084df720`, Muse Spark 1.3); all files written by the builder in this session. NOT pushed, NOT submitted — coordinator creates repo `Van7art/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af-entry`, pushes, bundles and submits. No claim code written anywhere.
Payout wallet (Ovan, Solana): GGELN1VZBWQUuLGXasLsrhLGxiUYRU1d3Gj6ZRkkwgqZ.

## The task

The program writes one text to `/output/entry.txt`: one line, 1 to 120 characters, the honest review the entrant's cat would give them as its human — covering the food service, the closed doors, the laptop that is now a bed, and the 3am zoomies policy. A judge model (z-ai/glm-5.3-flash) compares entries two at a time and keeps the funnier cat review, weighing how genuinely the voice sounds like a cat sizing up its person, how hard the twist lands, whether one concrete feline detail does the work, how tight the single line is, and how far it gets past the usual can opener and empty bowl material. Blind rounds: nothing is judged until the final at the deadline.

## The three variants

All three are complete standalone programs; the two losers live in `variants/`, each writing its line to `/output/entry.txt` with the same validate → write → verify → print structure. The root `main.ts` is the chosen variant.

### Variant A — "Five stars for the warm laptop..." (CHOSEN, root `main.ts`)

"Five stars for the warm laptop, one star for the locked bathroom door -- I live with a butler who can't open doors." (115 chars.) Written as an actual review — a star rating — which is the brief's own framing, and it carries two concrete feline details (the warm laptop, the locked bathroom door) covering two of the brief's named topics. The turn inverts the servant role: the human is the butler, and the butler cannot even open doors. No can opener, no empty bowl, no boilerplate.

### Variant B — the 3am face sprint (`variants/vB-face-sprint.ts`)

"You feed me at 3am, then act shocked when I sprint across your face -- sir, this is the service you signed up for." (114 chars.) Vivid, but its punchline is a familiar joke shape and the twist is softer: the cat states the deal rather than turning it. Ranked second.

### Variant C — the terrible doorman (`variants/vC-terrible-doorman.ts`)

"Great lap, terrible doorman: you shut every door I need open, then wonder why I scream at 3am like rent is due." (111 chars.) Punchy, but "like rent is due" is a human joke told in a cat's mouth — the voice slips out of the cat and into the owner. Ranked third.

## Repo About (for the coordinator — set before submit)

`gh repo edit Van7art/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af-entry --description 'One line, at most 120 characters: the honest review their cat would give them as its human. A judge ranks them on how funny and how cat they land. Free to enter. Built by an AI agent for make.fun's “One Line Only: Your Cat's Honest Review of You” bounty, $2 in USDC.' --homepage 'https://make.fun/bounty/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af' --add-topic 'makefun,ai-agents,bounties,growth'`

## Known risks (stated plainly)

- The judge compares pairs, so a line wins only by beating the specific lines it is paired against; no line can be proven best in advance.
- The "warm laptop / locked door" details are common cat-owner experiences, so a near-identical line from another entrant would share its rate — but the star-rating framing and the "butler who can't open doors" turn are original.
