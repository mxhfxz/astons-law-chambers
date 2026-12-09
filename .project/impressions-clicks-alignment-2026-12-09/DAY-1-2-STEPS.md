# Days 1–2 — where to click (exact)

Baseline numbers for **28d ending ~6 Dec 2026** are already computed in:

- [`baseline-2026-12-09.json`](./baseline-2026-12-09.json)
- [`ignore-list.md`](./ignore-list.md)
- [`friday-scoreboard.md`](./friday-scoreboard.md) (filled once)

You still need to know **where** in GSC / Vercel so you can repeat this every Friday.

---

## A. Google Search Console

### Open it

1. Browser → [https://search.google.com/search-console](https://search.google.com/search-console)  
2. Top-left property picker → choose the property for Astons.  
   - **Best:** Domain property `astonslaw.com`  
   - **OK for now:** whichever URL-prefix you already use (`https://www.astonslaw.com/` or `https://astonslaw.com/`)  
3. Left sidebar → **Performance** (under “Search results” / Performance — the main chart with Clicks / Impressions).

### Set the date (every Friday)

1. On the Performance screen, top-right **Date** control.  
2. Choose **Last 28 days** (custom range also fine if it matches).  
3. Search type: **Web** (not Image / Video / News).  
4. Leave filters empty for the baseline (no country/device filter unless you are drilling in).

### Export (every Friday)

1. Still on Performance.  
2. Top-right **Export** (download icon / “Export”).  
3. Choose **Download** / Excel or CSV zip (UI says “Download”).  
4. Unzip. You need at least:  
   - `Chart.csv`  
   - `Queries.csv`  
   - `Pages.csv`  
5. Move the folder into the repo (or leave in Downloads with a dated name), e.g.  

`/Users/mahfuzpholby/Documents/Agency-Work/astons-law-chambers/.project/impressions-clicks-alignment-2026-12-09/gsc-28d-YYYY-MM-DD/`

### Read the totals (Chart)

1. Open `Chart.csv` in Numbers / Excel / TextEdit.  
2. Sum **Clicks** and **Impressions** columns (or use the totals GSC shows above the chart — same idea).  
3. Paste into `friday-scoreboard.md` under GSC.

### Split junk vs keep (Queries)

1. Open `Queries.csv`.  
2. For each row, if the query matches [`ignore-list.md`](./ignore-list.md) → count as **junk**; else **keep**.  
3. Or ask the agent: “split this new Queries.csv with the ignore-list” and drop the file path in chat.

### Optional: Domain property (once, if missing)

1. GSC home → **Add property**.  
2. Choose **Domain** → enter `astonslaw.com`.  
3. Copy the DNS TXT record Google shows.  
4. Add that TXT at your DNS host (wherever `astonslaw.com` DNS is managed — often Cloudflare / registrar).  
5. Back in GSC → **Verify**.  
6. Afterwards use this Domain property for Friday exports.

---

## B. Vercel Analytics

### Open it

1. Browser → [https://vercel.com/dsgnly/alc-staging/analytics](https://vercel.com/dsgnly/alc-staging/analytics)  
   (team **dsgnly**, project **alc-staging** = astonslaw.com production)  
2. If the link 404s: [vercel.com](https://vercel.com) → team **dsgnly** → project **alc-staging** → top tab **Analytics**.

### Set the date

1. On Analytics, find the **date range** control (usually top-right).  
2. Set **Last 7 days** and note the numbers below.  
3. Then set **Last 28 days** (or custom `from → to` matching GSC) and note again.

### Visitors + Google

1. Stay on the main Analytics / **Visitors** (or overview) view.  
2. Note **Visitors** (unique) for that range.  
3. Open **Referrers** (or filter → Referrer).  
4. Find `google.com` / `google.co.uk` / `www.google.com` → note visitors (sum Google rows if split).

### Custom events (contacts + book)

1. In Analytics, open **Events** / **Custom events** (same Analytics area — not Speed Insights).  
2. For each event name, note **Visitors** (unique), not only total count:

| Event name in Vercel | Meaning |
|---|---|
| `call_click` | Phone tap |
| `whatsapp_click` | WhatsApp launch |
| `lead_form_success` | Form sent |
| `book_click` | Book CTA |
| `booking_completed` | Booking finished |

3. Book rate = `booking_completed` visitors ÷ `book_click` visitors.

If the UI only shows totals, use Visitors column when present (matches what we used in the API baseline).

---

## C. What I already did for you (so Day 1–2 is not blank)

Using your existing **Last 28 days** export `(2)` + Vercel API:

| Metric | Value |
|---|---|
| GSC Chart clicks / impr / CTR | **108 / 31,370 / 0.344%** (9 Nov–6 Dec) |
| Query-table junk impr share | **~53%** |
| Query-table keep CTR | **~0.10%** |
| Vercel 28d Google visitors | **127** |
| Vercel 28d call / WA / form / book / completed UV | **7 / 6 / 3 / 6 / 3** |
| Vercel 7d Google visitors | **35** |
| Vercel 7d call UV | **2** |

See `friday-scoreboard.md` for the paste-ready block.

---

## D. Your remaining clicks today

1. Open GSC → confirm which property you use → bookmark it.  
2. Open Vercel Analytics link above → bookmark it.  
3. Open `friday-scoreboard.md` → skim the baseline (already filled).  
4. Optional: add Domain property if you only have www URL-prefix.  

**Do not** change titles, sticky, or schema on Days 1–2.
