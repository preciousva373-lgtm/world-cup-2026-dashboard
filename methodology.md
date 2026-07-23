# How the World Cup 2026 dataset was built

**Not scraped by a script.** There's no crawler or API behind this — I ran ~10 targeted
web searches, opened the resulting articles, and manually transcribed the specific
figures each outlet reported. It's closer to compiling a literature table than scraping.

**Process, step by step:**
1. Searched for the final result, then progressively narrower topics (awards, knockout
   scores, physical/tracking data, squad demographics, attendance/broadcast records).
2. Read each returned article and pulled out only the concrete, attributable numbers —
   not summaries or paraphrased impressions.
3. Where sources disagreed (common for "as of" stats like cumulative distance covered,
   which keeps climbing as a team advances), I kept the most recent / most complete-
   tournament figure and logged the earlier partial one separately rather than
   averaging or guessing which was "right."
4. Anything I couldn't find a specific, named source for was left out — no interpolation
   or estimation dressed up as fact. That's why match-by-match pressing maps, individual
   positional-tracking exports, and tactical phase data aren't in here: FIFA doesn't
   publish that publicly, it's proprietary to FIFA/Opta and its broadcast partners.
5. Built the structured tables in `world-cup-2026-raw-data.xlsx`, with every row traceable
   to a numbered source in the **Sources** tab.

**Sheets in the workbook:**
- `README` — this same context, inside the file
- `Tournament Stats` — scale metrics (teams, matches, goals, attendance, data/broadcast)
- `Knockout Results` — every Round of 16 through Final scoreline with context
- `Top Scorers` — Golden Boot race
- `Awards` — Golden/Silver/Bronze Ball, Golden Glove, Best Young Player, Fair Play
- `Physical Performance` — distance/speed/sprint data as published by FIFA, plus
  hydration-break and heat-risk protocol notes
- `Global Squads` — foreign-born player share by team
- `Records Set` — the tournament's headline records
- `Sources` — all ~40 articles used, with outlet, title, and URL

**Honest gaps:** physical performance numbers are public-facing tracking snapshots
(FIFA.com's "Physical" stat tab), not raw GPS exports; squad-demographic percentages
are as calculated by the cited outlets from FIFA squad lists, not independently
recomputed; this covers the men's tournament only.
