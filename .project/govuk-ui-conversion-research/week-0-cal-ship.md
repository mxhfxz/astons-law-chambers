# Week 0 — Cal measurement ship (2026-11-14)

## Shipped in repo (pending your commit/push)

| File | Role |
|---|---|
| `app/api/webhooks/cal/route.ts` | POST receiver; HMAC via `ASTONS_WEBHOOK_SECRET`; Vercel `track` for created/cancelled/rescheduled |
| `lib/cal-webhook.ts` | Signature verify + PII-safe parse |
| `components/site/SiteBehaviour.tsx` | Global `bookerViewed` / `bookingSuccessfulV2` / `linkFailed`; remembers book placement |
| `lib/analytics.ts` | `cta_type` for new book funnel events |
| `.project/vercel-conversion-tracking/TRACKING-PLAN.md` | Event table updated |

## Your config (already done)

- Cal webhook → `https://astonslaw.com/api/webhooks/cal`
- Triggers: created / canceled / rescheduled
- Vercel env Secret: key + value `ASTONS_WEBHOOK_SECRET` (Production)

## After push to main

1. Wait for production deploy.
2. Cal.com → Edit webhook → **Ping test** → expect HTTP 200 / response body `ok` or `cal webhook ready` (GET).
3. On astonslaw.com: click **Book a call** (modal) → complete a test booking.
4. Vercel Analytics → Events: look for `booking_funnel_open` then `booking_completed` (`source=cal_embed` and/or `cal_webhook`).
5. Cancel the test booking → expect `booking_cancelled` from webhook.

## Success gate

Test booking produces at least one `booking_completed` with a known Cal booking. If not → stop UI CRO and debug.
