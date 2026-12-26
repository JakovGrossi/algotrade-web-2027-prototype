# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two audiences, served equally (confirmed 2026-12-26):

- **Students** who might compete: future quants and developers, mostly from European universities, deciding whether
  to apply. They want to know what the competition is, when it is, what they can win, what it costs them and how to apply.
- **Partners**: trading firms and other companies deciding whether to sponsor the 2027 edition. They want to see
  who has backed it before, how selective it is and who to talk to.

## Product Purpose

The landing page of the AlgoTrade Hackathon 2027: a 24-hour, in-person quantitative finance and algorithmic trading
hackathon in Zagreb, 21-23 May 2027, organised by students of EESTEC LC Zagreb.

Success, as the team defined it (confirmed 2026-12-26):

1. More and better applications than in 2026.
2. Prestige: AlgoTrade reads as the leading student-led quant hackathon in Europe, ahead of competing events.

## Positioning

Europe's leading student-led hackathon in quantitative finance and algorithmic trading. The whole competition,
including the market simulation the teams trade on, is built and run by students, and it puts competitors in front of
the trading firms that hire them. This wording is the team's own claim, written into the page for people and for
search engines.

## Operating Context

- Applications are not open yet: they open on 11 January 2027, close on 1 March, results on 15 March. Until then the
  page's main action is a calendar reminder for the opening day; it changes with the date.
- Lectures run 17-21 May, in person in Zagreb and streamed for anyone to follow. The opening ceremony is on 21 May,
  the hackathon on 22-23 May at Mozaik Event Centar.
- The page is shared as a link in chats and on social networks, and is opened on phones as much as on desktops.
- The team reviews the page together and gives feedback in its Discord. Team members hold different tastes; changes
  are agreed there before they are made.

## Capabilities and Constraints

- A static site: `index.html`, `css/site.css`, scripts in `js/` and `vendor/`, bundled by `python tools/bundle.py`.
  No framework, no build server. Hosted from the repository on GitHub Pages.
- The opening scene (black hole, funnel with candles, hand-over into the dates chart) needs WebGL2 and motion. Without
  them, and with reduced motion, the page shows a still version with the same content.
- **The scene's physics, camera, logo and scroll are the original's**, from `X-FER-AlgoTrade/algotrade-web-2027`
  (Višen's code). Only the look may differ. Confirmed as a firm rule.
- **Sharp, not pixelated.** Everything is drawn at full resolution. Pixels appear only as Ana's illustration
  (the vortex in Contact) and the few details tied to it. Confirmed as a firm rule after the team's feedback.
- **English only.** One language. Confirmed as a firm rule.
- Dates use a plain hyphen, never a long dash.
- Undecided: the partners of 2027 (the page says they are to be announced), the real domain and its canonical URL,
  a social preview image.

## Brand Commitments

- Name: AlgoTrade Hackathon 2027. Organiser: EESTEC LC Zagreb.
- **Ana's design is the visual identity.** Her artwork lives in the team's Google Drive folder "[05] Design"; the
  page takes its colours and illustrations from it. Confirmed as a firm rule.
- The team's own logo and mark (`assets/brand/logo-white.svg`, `assets/brand/mark.svg`, `js/mark.js`).
- Partner logos are shown as they are, in tiers (gold, silver, bronze, community).

## Evidence on Hand

- 2026 edition: more than 1,000 applications for 300 places (stated on the page).
- Prizes for 2027: €10,000 for the three best teams, as €5,000, €3,000 and €2,000.
- Partners of 2026, with logos, in `index.html` and `assets/`.
- Photographs from the 2025 and 2026 editions in `assets/photos/`.
- Not on hand, and not to be invented: testimonials, press quotes, statistics beyond the ones above, partners of 2027.

## Product Principles

1. Both audiences get their answer on one page: a student finds dates, prizes, costs and how to apply; a partner
   finds past partners, selectivity and a contact.
2. Prestige comes from what is true: the numbers of 2026, the firms that backed it, the students who build it.
3. The scene is the original's; the look is Ana's. Neither is reinvented.
4. The page must work without the scene: on phones, without WebGL, with reduced motion.
5. The team agrees on a change before it is made; a list of fixes is not a redesign.

## Accessibility & Inclusion

No standard has been set by the team. In place today: a still version for reduced motion and missing WebGL, text
alternatives for the scene's content, keyboard-reachable navigation.
