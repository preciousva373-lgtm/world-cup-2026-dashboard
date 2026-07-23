import React, { useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, LabelList
} from "recharts";

const FONT_LINK = "https://fonts.googleapis.com/css2?family=Anton&family=Oswald:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap";

const COLORS = {
  pitch: "#0B3D2E",
  pitchLight: "#12513C",
  grass: "#1E7145",
  gold: "#D4AF37",
  goldSoft: "#E8CE7A",
  cream: "#F4EFE2",
  ink: "#0D1410",
  red: "#B8232E",
};

const scorers = [
  { name: "Mbappé", team: "France", goals: 10 },
  { name: "Messi", team: "Argentina", goals: 8 },
  { name: "Bellingham", team: "England", goals: 7 },
  { name: "Haaland", team: "Norway", goals: 7 },
  { name: "Kane", team: "England", goals: 6 },
  { name: "Dembélé", team: "France", goals: 6 },
];

const awards = [
  { label: "Golden Ball", sub: "Best Player", name: "Rodri", team: "Spain", detail: "Started all 8 matches for the champions" },
  { label: "Silver Ball", sub: "2nd Best Player", name: "Lionel Messi", team: "Argentina", detail: "8 goals, 4 assists in his farewell World Cup" },
  { label: "Bronze Ball", sub: "3rd Best Player", name: "Kylian Mbappé", team: "France", detail: "Became football's all-time World Cup top scorer" },
  { label: "Golden Boot", sub: "Top Scorer", name: "Kylian Mbappé", team: "France", detail: "10 goals — most since Gerd Müller's 10 in 1970" },
  { label: "Golden Glove", sub: "Best Goalkeeper", name: "Unai Simón", team: "Spain", detail: "Just 1 goal conceded; 650 consecutive clean minutes" },
  { label: "Best Young Player", sub: "Under-21", name: "Pau Cubarsí", team: "Spain", detail: "Marshalled the tournament's stingiest defence" },
];

const bracket = {
  qf: [
    { a: "France", ag: 2, b: "Morocco", bg: 0 },
    { a: "England", ag: 2, b: "Norway", bg: 1, note: "AET" },
    { a: "Argentina", ag: 2, b: "Switzerland", bg: 1, note: "AET" },
    { a: "Spain", ag: 2, b: "Belgium", bg: 1 },
  ],
  sf: [
    { a: "Spain", ag: 2, b: "France", bg: 0 },
    { a: "Argentina", ag: 2, b: "England", bg: 1 },
  ],
  third: { a: "England", ag: 6, b: "France", bg: 4 },
  final: { a: "Spain", ag: 1, b: "Argentina", bg: 0, note: "AET · Torres 106'" },
};

const upsets = [
  { title: "All three hosts, out by the Round of 16", body: "Canada fell to Morocco, Mexico to England, and the USA to Belgium — none of the co-hosts reached the quarter-finals." },
  { title: "Brazil & Portugal bow out early", body: "Brazil were eliminated by a rampant Norway side; Portugal, with Cristiano Ronaldo, were beaten by eventual champions Spain in the Round of 16." },
  { title: "Messi's last dance falls one game short", body: "Lionel Messi, 39, said this would be his final World Cup. Argentina reached the final but lost 1-0 to Spain in extra time." },
  { title: "A final decided by a substitute", body: "Ferran Torres struck in the 106th minute — only the second substitute ever to score a World Cup final winner." },
];

const stats = [
  { value: "48", label: "Teams", sub: "first-ever 48-team World Cup" },
  { value: "104", label: "Matches", sub: "across 16 host cities" },
  { value: "308", label: "Goals", sub: "2.96 per match" },
  { value: "6.81M", label: "Attendance", sub: "smashed the 1994 record" },
  { value: "99.7%", label: "Occupancy", sub: "average stadium capacity" },
  { value: "3", label: "Host nations", sub: "USA · Mexico · Canada" },
];

const distanceLeaders = [
  { name: "Rodri", team: "Spain", km: 90.2 },
  { name: "Cucurella", team: "Spain", km: 84.0 },
  { name: "Olise", team: "France", km: 80.4 },
];

const speedLeaders = [
  { name: "Mbappé", team: "France", kmh: 37.6 },
  { name: "Kounde", team: "France", kmh: 36.1 },
  { name: "El Aynaoui", team: "Morocco", kmh: 35.8 },
];

const physicalNotes = [
  { label: "Mandatory hydration breaks", detail: "Every match carried two 3-minute breaks — around the 22nd and 67th minute — regardless of temperature, roof, or venue, a change from FIFA's older heat-threshold system." },
  { label: "Extreme heat risk", detail: "9 of the 16 host cities (incl. Atlanta, Dallas, Houston, Miami, Monterrey) were flagged 'extreme risk' for player heat stress by FIFPRO's WBGT guidelines." },
  { label: "Tracking data", detail: "FIFA published per-player distance, top speed, high-speed runs and sprint counts on FIFA.com throughout the tournament — the figures below are drawn from that published data, not from raw positional exports." },
];

const foreignBorn = [
  { name: "Curaçao", pct: 96.2 },
  { name: "DR Congo", pct: 85 },
  { name: "Morocco", pct: 73 },
  { name: "Bosnia & Herz.", pct: 50 },
  { name: "USA", pct: 23 },
  { name: "Tournament avg.", pct: 23.6 },
];

const globalNotes = [
  { label: "Highest diaspora share ever", detail: "23.6% of all 1,248 players were born outside the country they represented — up from under 9% at the 2006 World Cup." },
  { label: "Curaçao's Dutch pipeline", detail: "25 of Curaçao's 26 players were born in the Netherlands — the most diaspora-dependent squad in tournament history, from a nation of under 200,000 people." },
  { label: "USA's dual-national core", detail: "6 USMNT players were born outside the country, and more than half the 26-man roster holds dual citizenship." },
];

const recordsGrid = [
  { value: "1", label: "Goal conceded by Spain", sub: "the fewest ever by a World Cup winner, across 8 matches" },
  { value: "7", label: "Clean sheets — Unai Simón", sub: "an all-time record for a single tournament" },
  { value: "26.4%", label: "Of all matches were shutouts", sub: "55 clean sheets from 208 team-appearances" },
  { value: "63M", label: "US final viewers", sub: "Fox + Telemundo/Peacock — a US soccer record" },
  { value: "13 PB", label: "Data transported", sub: "13 million GB across tournament & broadcast networks" },
  { value: "3,000th", label: "All-time WC goal", sub: "scored by Argentina's Enzo Fernández vs Egypt" },
];

function Scoreline({ a, ag, b, bg, note, highlight }) {
  const aWin = ag > bg, bWin = bg > ag;
  return (
    <div className="flex items-center justify-between gap-3 py-2.5 px-3.5 rounded-lg" style={{ background: highlight ? "rgba(212,175,55,0.12)" : "rgba(244,239,226,0.04)", border: `1px solid ${highlight ? "rgba(212,175,55,0.4)" : "rgba(244,239,226,0.08)"}` }}>
      <span className="text-sm" style={{ fontFamily: "'Oswald',sans-serif", fontWeight: aWin ? 600 : 400, color: aWin ? COLORS.goldSoft : "#C9C2AE" }}>{a}</span>
      <div className="flex items-center gap-1.5 shrink-0">
        <span className="text-base tabular-nums" style={{ fontFamily: "'IBM Plex Mono',monospace", fontWeight: 600, color: aWin ? COLORS.gold : "#9C9686" }}>{ag}</span>
        <span className="text-xs" style={{ color: "#6B6656" }}>–</span>
        <span className="text-base tabular-nums" style={{ fontFamily: "'IBM Plex Mono',monospace", fontWeight: 600, color: bWin ? COLORS.gold : "#9C9686" }}>{bg}</span>
      </div>
      <span className="text-sm text-right" style={{ fontFamily: "'Oswald',sans-serif", fontWeight: bWin ? 600 : 400, color: bWin ? COLORS.goldSoft : "#C9C2AE" }}>{b}</span>
      {note && <span className="hidden" />}
    </div>
  );
}

function CustomTick({ x, y, payload }) {
  const row = scorers.find(s => s.name === payload.value);
  return (
    <g transform={`translate(${x},${y})`}>
      <text x={0} y={0} dy={4} textAnchor="end" fill="#E8E2D0" style={{ fontFamily: "'Oswald',sans-serif", fontSize: 13, fontWeight: 500 }}>{payload.value}</text>
      <text x={0} y={16} dy={4} textAnchor="end" fill="#7A7563" style={{ fontFamily: "'Oswald',sans-serif", fontSize: 10.5 }}>{row?.team}</text>
    </g>
  );
}

const TABS = ["Overview", "Knockout Run", "Golden Boot", "Awards", "Physical Data", "Global Squads", "Records"];

function MiniBar({ data, valueKey, unit, max }) {
  return (
    <div className="space-y-3">
      {data.map((d) => (
        <div key={d.name}>
          <div className="flex justify-between items-baseline mb-1">
            <span className="text-sm" style={{ fontWeight: 600, color: "#E8E2D0" }}>{d.name}{d.team && <span className="ml-2 text-[11px] font-normal" style={{ color: "#8A8571" }}>{d.team}</span>}</span>
            <span style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 12.5, color: COLORS.goldSoft }}>{d[valueKey]}{unit}</span>
          </div>
          <div className="h-2 rounded-full overflow-hidden" style={{ background: "rgba(244,239,226,0.08)" }}>
            <div className="h-full rounded-full" style={{ width: `${(d[valueKey] / max) * 100}%`, background: `linear-gradient(90deg, ${COLORS.grass}, ${COLORS.gold})` }} />
          </div>
        </div>
      ))}
    </div>
  );
}

function NoteCard({ label, detail }) {
  return (
    <div className="rounded-xl p-4" style={{ background: "rgba(244,239,226,0.04)", border: "1px solid rgba(244,239,226,0.09)" }}>
      <div className="text-sm mb-1" style={{ fontWeight: 600, color: COLORS.goldSoft }}>{label}</div>
      <div className="text-[13px] leading-relaxed" style={{ color: "#B9B39F", fontWeight: 300 }}>{detail}</div>
    </div>
  );
}

export default function WorldCupDashboard() {
  const [tab, setTab] = useState("Overview");

  return (
    <div style={{ background: COLORS.pitch, minHeight: "100%", color: COLORS.cream, fontFamily: "'Oswald',sans-serif" }} className="w-full">
      <style>{`@import url('${FONT_LINK}');
        .wc-bg { background-image: radial-gradient(circle at 15% 10%, rgba(212,175,55,0.08), transparent 40%), radial-gradient(circle at 90% 85%, rgba(212,175,55,0.06), transparent 45%); }
        .stripe { background: repeating-linear-gradient(90deg, rgba(244,239,226,0.025) 0px, rgba(244,239,226,0.025) 60px, transparent 60px, transparent 120px); }
        ::-webkit-scrollbar { height: 6px; width: 6px; }
      `}</style>

      <div className="wc-bg stripe">
        {/* Hero */}
        <div className="px-5 sm:px-10 pt-9 pb-6 border-b" style={{ borderColor: "rgba(212,175,55,0.25)" }}>
          <div className="flex items-center gap-2 mb-4">
            <span style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 11, letterSpacing: "0.18em", color: COLORS.gold }}>FIFA WORLD CUP 2026 · USA · MEXICO · CANADA</span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div>
              <h1 style={{ fontFamily: "'Anton',sans-serif", fontSize: "clamp(2.4rem,6vw,4.2rem)", lineHeight: 0.95, letterSpacing: "0.01em", color: COLORS.cream }}>
                SPAIN <span style={{ color: COLORS.gold }}>ARE CHAMPIONS</span>
              </h1>
              <p className="mt-3 max-w-xl text-sm sm:text-base" style={{ color: "#B9B39F", fontWeight: 300 }}>
                La Roja beat Argentina 1–0 after extra time at MetLife Stadium on July 19 — their second World Cup title, sealed by substitute Ferran Torres in the 106th minute.
              </p>
            </div>
            <div className="flex gap-4 items-center shrink-0 rounded-xl px-5 py-4" style={{ background: "rgba(0,0,0,0.25)", border: `1px solid rgba(212,175,55,0.3)` }}>
              <div className="text-center">
                <div style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 10, color: "#9C9686", letterSpacing: "0.1em" }}>SPAIN</div>
                <div style={{ fontFamily: "'Anton',sans-serif", fontSize: "2.6rem", color: COLORS.gold, lineHeight: 1 }}>1</div>
              </div>
              <div style={{ color: "#6B6656", fontFamily: "'Anton',sans-serif", fontSize: "1.6rem" }}>–</div>
              <div className="text-center">
                <div style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 10, color: "#9C9686", letterSpacing: "0.1em" }}>ARGENTINA</div>
                <div style={{ fontFamily: "'Anton',sans-serif", fontSize: "2.6rem", color: "#C9C2AE", lineHeight: 1 }}>0</div>
              </div>
              <div className="ml-2 pl-4 border-l text-xs" style={{ borderColor: "rgba(244,239,226,0.15)", color: "#9C9686", fontFamily: "'IBM Plex Mono',monospace" }}>
                AET<br/>Torres 106'
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="px-5 sm:px-10 flex gap-1 pt-4 overflow-x-auto">
          {TABS.map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className="px-4 py-2 text-sm whitespace-nowrap rounded-t-lg transition-colors"
              style={{
                fontFamily: "'Oswald',sans-serif",
                fontWeight: 600,
                letterSpacing: "0.02em",
                color: tab === t ? COLORS.ink : "#B9B39F",
                background: tab === t ? COLORS.gold : "transparent",
              }}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="px-5 sm:px-10 py-7" style={{ background: "rgba(0,0,0,0.15)" }}>

        {tab === "Overview" && (
          <div className="space-y-8">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {stats.map(s => (
                <div key={s.label} className="rounded-xl p-4" style={{ background: "rgba(244,239,226,0.04)", border: "1px solid rgba(244,239,226,0.09)" }}>
                  <div style={{ fontFamily: "'Anton',sans-serif", fontSize: "1.9rem", color: COLORS.goldSoft, lineHeight: 1 }}>{s.value}</div>
                  <div className="mt-1.5 text-xs" style={{ fontWeight: 600, letterSpacing: "0.03em" }}>{s.label}</div>
                  <div className="text-[11px] mt-0.5" style={{ color: "#8A8571" }}>{s.sub}</div>
                </div>
              ))}
            </div>

            <div>
              <h2 style={{ fontFamily: "'Anton',sans-serif", fontSize: "1.4rem", color: COLORS.gold }} className="mb-3">STORYLINES THAT DEFINED IT</h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {upsets.map(u => (
                  <div key={u.title} className="rounded-xl p-4" style={{ background: "rgba(244,239,226,0.04)", border: "1px solid rgba(244,239,226,0.09)" }}>
                    <div className="text-sm mb-1" style={{ fontWeight: 600, color: COLORS.goldSoft }}>{u.title}</div>
                    <div className="text-[13px] leading-relaxed" style={{ color: "#B9B39F", fontWeight: 300 }}>{u.body}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === "Knockout Run" && (
          <div className="space-y-8">
            <div>
              <h2 style={{ fontFamily: "'Anton',sans-serif", fontSize: "1.4rem", color: COLORS.gold }} className="mb-3">QUARTER-FINALS</h2>
              <div className="grid sm:grid-cols-2 gap-2.5">
                {bracket.qf.map((m, i) => <Scoreline key={i} {...m} />)}
              </div>
            </div>
            <div>
              <h2 style={{ fontFamily: "'Anton',sans-serif", fontSize: "1.4rem", color: COLORS.gold }} className="mb-3">SEMI-FINALS</h2>
              <div className="grid sm:grid-cols-2 gap-2.5">
                {bracket.sf.map((m, i) => <Scoreline key={i} {...m} />)}
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <h2 style={{ fontFamily: "'Anton',sans-serif", fontSize: "1.4rem", color: COLORS.gold }} className="mb-3">THIRD-PLACE PLAY-OFF</h2>
                <Scoreline {...bracket.third} />
                <p className="text-[12px] mt-2" style={{ color: "#8A8571" }}>Bukayo Saka scored a hat-trick as England beat France 6–4 in a shootout of a match.</p>
              </div>
              <div>
                <h2 style={{ fontFamily: "'Anton',sans-serif", fontSize: "1.4rem", color: COLORS.gold }} className="mb-3">FINAL</h2>
                <Scoreline {...bracket.final} highlight />
                <p className="text-[12px] mt-2" style={{ color: "#8A8571" }}>MetLife Stadium, East Rutherford, NJ — July 19, 2026.</p>
              </div>
            </div>
          </div>
        )}

        {tab === "Golden Boot" && (
          <div>
            <h2 style={{ fontFamily: "'Anton',sans-serif", fontSize: "1.4rem", color: COLORS.gold }} className="mb-1">RACE FOR THE GOLDEN BOOT</h2>
            <p className="text-[13px] mb-5" style={{ color: "#8A8571" }}>Mbappé's 10 goals are the most in a single World Cup since Gerd Müller's 10 in 1970 — and make him football's all-time leading World Cup scorer.</p>
            <div style={{ width: "100%", height: 320 }}>
              <ResponsiveContainer>
                <BarChart data={scorers} layout="vertical" margin={{ top: 5, right: 30, left: 10, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(244,239,226,0.08)" horizontal={false} />
                  <XAxis type="number" tick={{ fill: "#8A8571", fontFamily: "IBM Plex Mono", fontSize: 11 }} axisLine={{ stroke: "rgba(244,239,226,0.15)" }} tickLine={false} />
                  <YAxis type="category" dataKey="name" width={110} tick={<CustomTick />} axisLine={false} tickLine={false} />
                  <Tooltip
                    cursor={{ fill: "rgba(212,175,55,0.08)" }}
                    contentStyle={{ background: "#0D1410", border: "1px solid rgba(212,175,55,0.3)", borderRadius: 8, fontFamily: "Oswald" }}
                    labelStyle={{ color: COLORS.goldSoft }}
                    itemStyle={{ color: "#E8E2D0" }}
                  />
                  <Bar dataKey="goals" radius={[0, 6, 6, 0]} barSize={22}>
                    {scorers.map((s, i) => (
                      <Cell key={i} fill={i === 0 ? COLORS.gold : "#4A7A5E"} />
                    ))}
                    <LabelList dataKey="goals" position="right" fill="#E8E2D0" style={{ fontFamily: "IBM Plex Mono", fontSize: 12, fontWeight: 600 }} />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {tab === "Awards" && (
          <div>
            <h2 style={{ fontFamily: "'Anton',sans-serif", fontSize: "1.4rem", color: COLORS.gold }} className="mb-4">INDIVIDUAL HONOURS</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {awards.map(a => (
                <div key={a.label} className="rounded-xl p-4" style={{ background: "rgba(244,239,226,0.04)", border: "1px solid rgba(244,239,226,0.09)" }}>
                  <div style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 10, letterSpacing: "0.1em", color: COLORS.gold }}>{a.label.toUpperCase()}</div>
                  <div className="text-[11px] mb-2" style={{ color: "#8A8571" }}>{a.sub}</div>
                  <div style={{ fontFamily: "'Anton',sans-serif", fontSize: "1.25rem", color: COLORS.cream }}>{a.name}</div>
                  <div className="text-xs mb-2" style={{ color: "#B9B39F" }}>{a.team}</div>
                  <div className="text-[12.5px] leading-snug" style={{ color: "#8A8571", fontWeight: 300 }}>{a.detail}</div>
                </div>
              ))}
              <div className="rounded-xl p-4" style={{ background: "rgba(244,239,226,0.04)", border: "1px solid rgba(244,239,226,0.09)" }}>
                <div style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 10, letterSpacing: "0.1em", color: COLORS.gold }}>FAIR PLAY AWARD</div>
                <div className="text-[11px] mb-2" style={{ color: "#8A8571" }}>Cleanest discipline record</div>
                <div style={{ fontFamily: "'Anton',sans-serif", fontSize: "1.25rem", color: COLORS.cream }}>Netherlands</div>
                <div className="text-xs mb-2" style={{ color: "#B9B39F" }}>&nbsp;</div>
                <div className="text-[12.5px] leading-snug" style={{ color: "#8A8571", fontWeight: 300 }}>Awarded to the team with the best disciplinary record across the tournament.</div>
              </div>
            </div>
          </div>
        )}
        {tab === "Physical Data" && (
          <div className="space-y-8">
            <div className="grid sm:grid-cols-2 gap-8">
              <div>
                <h2 style={{ fontFamily: "'Anton',sans-serif", fontSize: "1.2rem", color: COLORS.gold }} className="mb-1">DISTANCE COVERED (TOURNAMENT TOTAL)</h2>
                <p className="text-[12px] mb-4" style={{ color: "#8A8571" }}>Per FIFA's published tracking data, via Sofascore.</p>
                <MiniBar data={distanceLeaders} valueKey="km" unit=" km" max={95} />
              </div>
              <div>
                <h2 style={{ fontFamily: "'Anton',sans-serif", fontSize: "1.2rem", color: COLORS.gold }} className="mb-1">FASTEST RECORDED SPRINTS</h2>
                <p className="text-[12px] mb-4" style={{ color: "#8A8571" }}>Single fastest sprint recorded per player during the tournament.</p>
                <MiniBar data={speedLeaders} valueKey="kmh" unit=" km/h" max={40} />
              </div>
            </div>
            <div>
              <h2 style={{ fontFamily: "'Anton',sans-serif", fontSize: "1.4rem", color: COLORS.gold }} className="mb-3">HEAT, HYDRATION & DATA CAVEATS</h2>
              <div className="grid sm:grid-cols-3 gap-3">
                {physicalNotes.map(n => <NoteCard key={n.label} {...n} />)}
              </div>
            </div>
          </div>
        )}

        {tab === "Global Squads" && (
          <div className="space-y-8">
            <div>
              <h2 style={{ fontFamily: "'Anton',sans-serif", fontSize: "1.4rem", color: COLORS.gold }} className="mb-1">SHARE OF SQUAD BORN ABROAD</h2>
              <p className="text-[12px] mb-4" style={{ color: "#8A8571" }}>Selected squads vs. the 48-team tournament average, per the Oxford Migration Observatory / TUDN migration census.</p>
              <MiniBar data={foreignBorn} valueKey="pct" unit="%" max={100} />
            </div>
            <div>
              <h2 style={{ fontFamily: "'Anton',sans-serif", fontSize: "1.4rem", color: COLORS.gold }} className="mb-3">WHAT'S DRIVING IT</h2>
              <div className="grid sm:grid-cols-3 gap-3">
                {globalNotes.map(n => <NoteCard key={n.label} {...n} />)}
              </div>
            </div>
          </div>
        )}

        {tab === "Records" && (
          <div>
            <h2 style={{ fontFamily: "'Anton',sans-serif", fontSize: "1.4rem", color: COLORS.gold }} className="mb-4">RECORDS SET IN 2026</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {recordsGrid.map(s => (
                <div key={s.label} className="rounded-xl p-4" style={{ background: "rgba(244,239,226,0.04)", border: "1px solid rgba(244,239,226,0.09)" }}>
                  <div style={{ fontFamily: "'Anton',sans-serif", fontSize: "1.9rem", color: COLORS.goldSoft, lineHeight: 1 }}>{s.value}</div>
                  <div className="mt-1.5 text-xs" style={{ fontWeight: 600, letterSpacing: "0.02em" }}>{s.label}</div>
                  <div className="text-[11px] mt-0.5" style={{ color: "#8A8571" }}>{s.sub}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="px-5 sm:px-10 py-4 text-[11px] flex flex-wrap justify-between gap-2" style={{ color: "#6B6656", borderTop: "1px solid rgba(244,239,226,0.08)", fontFamily: "'IBM Plex Mono',monospace" }}>
        <span>Sources: FIFA.com, Sofascore, Oxford Migration Observatory, Statista, TelecomLead, Climate Central, FIFPRO</span>
        <span>Compiled July 23, 2026</span>
      </div>
    </div>
  );
}
