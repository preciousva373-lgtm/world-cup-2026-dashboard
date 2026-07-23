# FIFA World Cup 2026 — Dataset & Dashboard

A manually-compiled, source-traceable dataset covering the first 48-team FIFA World
Cup (June–July 2026), plus a React/Recharts dashboard for exploring it.

Compiled by **Jibrin Abi Precious**.
🔗 **[View the live dashboard](https://world-cup-2026-dashboard-app.vercel.app/)**

## What's in here

| Path | Description |
|---|---|
| `data/` | 8 CSVs — tournament stats, knockout results, top scorers, awards, physical performance, squad demographics, records, and a full source log |
| `dashboard/WorldCupDashboard.jsx` | Interactive dashboard built with React + Recharts |
| `methodology.md` | How the data was compiled and its known limitations |

## Data source & method

This is **not scraped**. Every figure was manually pulled from a named, dated news
article or FIFA/Opta-sourced report — see `methodology.md` for the full process and
`data/sources.csv` for the ~40-article source log with outlet, title, and URL for
each one.

**Known gaps** (also detailed in `methodology.md`):
- Physical performance figures are FIFA.com's public "Physical" stat tab, not raw GPS exports
- Squad-demographic percentages are as calculated by the cited outlets, not independently recomputed
- Men's tournament only
- Where sources disagreed on cumulative "as of" stats, the most complete-tournament figure was kept and the earlier partial figure logged separately (not averaged)

## Dashboard

`dashboard/WorldCupDashboard.jsx` is a self-contained React component (uses
`recharts` for charts). To run it standalone:

```bash
npx create-react-app wc26-dashboard
cd wc26-dashboard
npm install recharts
# copy WorldCupDashboard.jsx into src/, import it in App.js
npm start
```

Or drop it into any existing React project that has `recharts` installed.

## License

Data compiled from publicly reported figures; see `LICENSE` for terms on this
compilation. Original reporting rights remain with the outlets listed in
`data/sources.csv`.
