# Stress test — UK clicks action plan

**Date:** 2026-11-21  
**Standard:** Assume the plan is wrong until evidence survives challenge. No SEO-blog crutches.  
**Inputs:** `uk-clicks-action-plan.md`, `findings.md`, `gsc-export-3mo/*`, Google Search Central (site moves, geotargeting, hreflang, titles, helpful content).

---

## Verdict (no soft landing)

| Claim in the plan | Survives? | Confidence after stress |
|-------------------|-----------|-------------------------|
| Goal = UK clicks on converting URLs, not more impr | **Yes** | High — metric framing is sound |
| Do not mass-refresh the site | **Yes** | High — matches Google + your history |
| “Winners” (guide/timescales/fees) are the growth engine | **Partially** | **Low–medium** — CTR higher, absolute clicks tiny |
| Police-station content deepen → UK custody demand | **Weak** | **Low** — SERP intent is “solicitor” |
| P0 host/canonical align is “low risk” | **Overstated** | Medium risk if botched; needed eventually |
| P3 locale / hreflang will reduce wrong SERPs | **Mostly false** | Low — diagnosis doesn’t match country data |
| Titles one-by-one will lift clicks | **Unproven** | Low–medium — plausible on some URLs only |
| Internal links → more winner impressions | **Unproven** | Low — cheap, not a growth thesis |
| Plan can deliver “more conversions” in 90d | **Overclaimed** | Low without non-Search channels |

**Commit recommendation:** Keep the **safety rails** and **measurement**. Downgrade **growth expectations**. Rewrite P1/P3 logic before treating this as a conversion plan.

---

## Attack 1 — Absolute numbers kill the “grow winners” story

Plan narrative: guides/timescales/fees are where humans click → invest there.

| URL (3mo) | Clicks | Impr | CTR |
|-----------|--------|------|-----|
| www home | **125** | 103,656 | 0.12% |
| apex home | **51** | 47,737 | 0.11% |
| `/timescales` | **38** | 5,656 | 0.67% |
| `/guides/first-24-hours-after-arrest` | **38** | 4,944 | 0.77% |
| `/about` | **20** | 814 | 2.46% |
| `/fees` | **5** | 273 | 1.83% |
| `/police-station-representation` | **0** | 37 | 0% |

**Falsifier:** Even **doubling** timescales + guide clicks adds ~**76 clicks / quarter** (~0.8/day). Home still dominates absolute clicks. Fees at n=5 is **noise**, not a proven winner.

**Implication:** P1 is correct as *hygiene / don’t abandon pages that work*, wrong as *primary conversion growth lever*. False confidence if you expect commercial lift from this alone.

---

## Attack 2 — Country data breaks the “US serving” diagnosis

Plan P3 implies wrong-country / locale bleed. Countries.csv (3mo):

| Country | Clicks | Impressions |
|---------|--------|-------------|
| United Kingdom | **268** | **158,676** (~96% impr) |
| United States | 2 | 1,171 |
| All other | ~36 | ~5k |

**Falsifier:** Impression flood is **UK-attributed**, not US geotarget failure. US-spelling queries (`dui lawyer`, `criminal defense attorney`, …) with ~70k impr and ~0 clicks are largely sitting inside the **UK** country bucket (query export has no country column; country totals leave almost no room for those impr to be US-only).

**Implication:**

- P3 hreflang / “UK signals” will **not** delete those impressions. Wrong mechanism.
- Problem is **query–page matching** (Google pairing a UK `.com` chambers site with American-phrased / generic “criminal lawyer” SERPs), not “Google thinks we’re in Ohio.”
- Expectation that locale work → cleaner UK CTR is **false confidence**.

---

## Attack 3 — Attributed clicks contradict “don’t chase solicitor”

From Queries.csv (top 1000; only **67** clicks attributed — GSC anonymises heavily, so this is directional, not complete):

- Brand (`aston` / `ghulam`): **~18** clicks  
- Queries containing solicitor / lawyer / firm / attorney with clicks: **~41** clicks  
- Top non-brand: `criminal law firms london`, `criminal solicitors london`, `criminal defence solicitors…`

Plan P4: don’t chase solicitor SERPs.

**Partial falsifier:** Where GSC *names* a query, humans who click mostly typed **solicitor / firm / lawyer + London**. Informational “situation” strings (`first 24`, `timescale`, `fees`) barely appear as attributed queries — yet those **pages** still get clicks (anonymised queries or long-tail).

**Implication:**

- “Don’t pretend to be a solicitor firm” remains ethically/BSB correct.  
- “Solicitor SERPs are useless” is **overstated** — they are where *named* clicks live.  
- Guide/timescales growth does **not** replace brand + London criminal-search demand. Plan undersells brand defence and oversells mid-funnel guides as the commercial spine.

---

## Attack 4 — Police station “product-market failure” is mostly **profession** mismatch

Police/arrest-ish queries in export: ~60 rows, ~2.9k impr, **~2 clicks**. Dominant strings:

- `police station solicitors` / `… london` / `police interview solicitors` / `police bail solicitors`

People searching custody help are asking for a **solicitor** (often duty scheme mental model). Astons’ police URL has **37 impr / 0 clicks** — but the wider “police” demand in GSC also gets **~0 clicks** for this site.

**Falsifier:** Deepening chambers copy on `/police-station-representation` does not change the SERP’s dominant intent. You may gain a few impr for the URL and still get zero clicks against solicitor results + GOV.UK + big firms.

**Implication:** P1.3 as written is the **highest false-confidence item** in the growth stack. Safer reframes: (a) treat as brand/trust page for people already considering Astons; (b) only invest after an unlocked honest positioning vs duty solicitor / direct access reality; (c) do **not** expect Search to fill the custody funnel from this URL in 90 days.

---

## Attack 5 — P0 host consolidation risk was understated

- www home: pos **3.39**, 125 clicks, 103k impr  
- apex home: pos **44.8**, 51 clicks  

Vercel already **308** www → apex. GSC still *reports* www as the strong URL (lag, or Google still choosing www as search canonical in places).

**Risks the plan calls “Low”:**

1. Aligning absolute canonicals/sitemap hard to apex while Google still *shows* www can cause **temporary ranking/URL churn** (documented community pain; Google: expect fluctuation when consolidating).  
2. “Request indexing on apex home” does not force a swap.  
3. Worst case is not delist — it is **weeks of noisy home metrics** while signals merge. Given home carries most clicks, this is **business-visible**.

**Safer stress-tested P0:**

1. **Measure-only first:** Domain property + confirm live 308 on www→apex for Googlebot UA.  
2. Inspect live canonical on both hosts (after redirect, only apex HTML matters).  
3. If tags already point at apex (or relative resolving to apex post-redirect), **do nothing** for 14–28d.  
4. Only change sitemap/canonicals if they still advertise www as canonical **in conflict** with the 308.

Do **not** ship P0.1 in the same window as a title change or content deepen.

---

## Attack 6 — hreflang self-ref is likely placebo

Google: hreflang is for **alternate language/locale versions**; language is detected from content, not `lang=` / hreflang alone. Self-ref on a single-URL site has **no alternate to swap**. Geotargeting via GSC country target is **gone** for this use case.

**Implication:** Keep P3 “optional / low expectation.” Do not put it on the critical path. Calling it a “test” without a measurable success metric is false confidence.

---

## Attack 7 — Title sequencing looks scientific; evidence is thin

Google: titles affect **click decision**, not rank. Own GSC: brand titles click; page-1 on junk queries does not.

What we **don’t** have:

- Side-by-side CTR for the new home title (shipped 2026-11-21 — too early).  
- Proof that guide/timescales CTR is title-limited vs intent/position-limited.  
- Query-level CTR for those URLs (anonymisation).

Pos ~7–9 with 0.7% CTR may be **intent rejection** (wrong profession / wrong promise), not a bad title. Changing title without knowing the query mix can flatline or drop clicks.

**Guardrail that survives:** one URL, 14d, stop if UK clicks on that URL fall.  
**Claim that does not survive:** “human titles on winners → more conversions.”

---

## Attack 8 — Internal links are cheap, not a thesis

No evidence in this dump that winners lack crawl or internal discovery (they already rank ~5–9). Extra links may help a little; they will not create demand. Mark as **safe maintenance**, not a lever that “strengthens relevance” in a measurable commercial way within 90d.

---

## Attack 9 — Success criteria are easy to fake-pass / fake-fail

| Criterion | Stress |
|-----------|--------|
| UK clicks on 4 winner URLs up in 28d | n is small (guide+timescales ~76 clicks / 3mo). ±20% swings are noise. Seasonality (arrest/search volume) unaccounted. |
| Homepage CTR up or impr down with clicks stable | Host consolidation alone can move CTR by changing the impression mix — **not** proof of better titles. |
| US-spelling impr down “nice to have” | Correctly optional — and likely **won’t** move from this plan. |
| GB contacts up | **Not measured in the plan’s evidence base.** SEO clicks ≠ instructions. Without Vercel GB call/WA baseline, conversion claim is unsupported. |

**Missing kill criteria:** What if winners’ UK clicks rise 10% and contacts stay flat? Plan would “pass” SEO and fail the business. Add: contacts are the real pass; GSC is leading indicator only.

---

## Attack 10 — Recrawl safety %s were rhetorical

“~40% / 30% / 15% / 15%” were rough narrative splits, not measured impact shares. Safe items (GSC filters, links) are **low impact**. Higher-impact items (host canonical, titles, police content) sit in careful/unproven. So “70% of the plan is safe” ≠ “70% of expected upside is safe.”

**Honest rewrite:** Most of the **upside the plan markets** sits in the **unproven** half. Most of the **safe** half is measurement and hygiene.

---

## What still holds after stress

1. **Do not** run another whole-site refresh.  
2. **Do not** chase US-spelling SERPs or mass PA sprawl.  
3. **Do** clean measurement (Domain property, UK filters, host truth).  
4. **Do** protect brand queries and existing guide/timescales URLs (don’t break them).  
5. **Do** one change at a time if you change SERP/copy at all.  
6. Homepage junk CTR at pos ~3 is real — but fixing it may mean **losing wrong impressions**, not gaining right clicks. That can look like a traffic drop in vanity metrics while being healthy.

---

## Revised confidence by workstream

| Workstream | Do it? | Expected UK click effect (90d) | Delist/refresh risk |
|------------|--------|--------------------------------|---------------------|
| GSC Domain + baselines | Yes | None (clarity only) | None |
| Verify 308; change tags only if conflict | Yes, carefully | Clarity; possible temporary home churn | Medium if rushed |
| Internal links to winners | Optional | Negligible–small | Very low |
| One title after home 14d | Only with unlock + kill switch | Small / unknown | Low per URL |
| Police content deepen | **Defer or re-scope** | Likely near-zero clicks | Low crawl risk; high **false hope** |
| hreflang en-GB self-ref | Skip or last | Likely none | Low |
| `.co.uk` | Out of 90d | High migration cost | High fluctuation |
| Non-Search UK demand (citations, GBP, referrals) | Underspecified in plan | Possibly larger than SEO tweaks | N/A |

---

## Commit gate (stress-tested)

Commit to the plan **only if** you accept all of the following:

1. This is a **risk-managed hygiene + learning** plan, not a proven path to “more UK conversions.”  
2. Absolute Search click gains from P1/P2 may be **tens of clicks per quarter**, not a pipeline.  
3. Police-station Search demand for this site is **not** established; solicitor-intent SERPs dominate.  
4. Locale/hreflang will **not** fix US-spelling impression junk under UK.  
5. P0 host work is **measurement-first**; no bundling with content/title deploys.  
6. Pass/fail includes **GB contacts**, not only GSC CTR.  
7. If home UK clicks fall >X% for 14d after any host-tag change → **revert tags** (define X before shipping; suggested starting point: 25% vs prior 14d, same host property).

If any of those are unacceptable, the plan as marketed should not be committed — only the **safe measurement + no-refresh** subset.
