# Week 0 baseline — contact definition (2026-11-14)

**Source:** user (Mahfuz), in-session.

## What counts as one website contact

| Channel | Counts as contact when… | Measurable proxy |
|---|---|---|
| Phone | They **call** (`tel:` → call placed) | `call_click` |
| Form | They **send a form** (submit success) | `lead_form_success` |
| Cal | They **complete a booking request** | `booking_completed` (embed and/or webhook) |
| WhatsApp | Ideal = they **send a message**; we can’t see that, so **launching WhatsApp** (`wa.me` click) is enough | `whatsapp_click` |

## Scope of “5–15 contacts / week”

**Website only** — not Google Business, saved number, referrals, or other off-site inbound.

## How to score a week (Friday check)

```
site_contacts ≈ unique visitors who did any of:
  call_click
  + whatsapp_click
  + booking_completed   (prefer source=cal_webhook or dedupe uid; embed may double-count)
  + lead_form_success
```

Do **not** sum raw click totals (one person can click Call twice). Prefer **unique visitors per event**, then combine carefully (a visitor may appear in more than one channel — for “contacts” count the person once if possible; if not, report per-channel uniques and a note).

## Still useful to collect later (optional)

Rough last-14-day **manual** channel split if known — not required to start Week 1 banner test; Vercel proxies above are the yardstick given this definition.

## Week 1 banner test Pass/Fail (uses this definition)

- **Pass:** total site contact proxies (Call + WA launch + booking completed + form success) **flat or up** vs prior 7–14 days after banner removed.
- **Fail:** material drop in those proxies (or in Call specifically if WA/book/form hold) → restore banner.

Full windows, Sunday confounders, placement split, and what Mahfuz can paste: `week-1-banner-off.md` (updated 2026-11-15).
