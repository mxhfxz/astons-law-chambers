# Push stress test — 2026-11-22

## Scope to ship (product)

| Path | Change |
|------|--------|
| `content/sections/about.html` | User-locked About (H1, lead, Practice→Regulation) |
| `app/preview-styles.css` | `.hero--page` floor = `80vh` (same as home) |
| `.project/ui-model/Hero.md` + `lib/styleguide-spec.ts` | Spec sync for height |
| `app/about/page.tsx` + `app/layout.tsx` | Person `sameAs` + Law Society URL |

Do **not** need to ship for this release: `.project/seo-human-technical-balance-2026-11-21/*` notes (docs only).

## Checks run

| Check | Result |
|-------|--------|
| About H1 = `About` | Pass (live HTML) |
| Lead = Serving across London / Birmingham / Manchester… | Pass |
| User Practice / Ghulam / Regulation strings | Pass |
| No Snaresbrook / we-assist leftovers | Pass |
| Internal About links (DA, litigation, legal-aid, PA, fees, complaints) | 200 |
| Home / fees HTTP | 200 |
| `npm run type-check` | Pass |
| Schema: no FAQ / no ratings on About | Pass |
| Schema leave-as-is (knowsAbout, Service, areaServed) | User-accepted |

## Soft risks (not blockers)

1. **About meta title/description** still old marketing SERP strings — intentional under SERP lock; H1 and body diverge from tab title.
2. **Law Society** in Person `sameAs` but not linked in About body — harmless; real register URL.
3. **BMIF** still 🚩 verify-with-client comment — pre-existing.
4. **80vh on all page heroes** — short heroes get more empty panel; intentional; desktop ≥1024 only for that rule.
5. **Removed** About→Contact body link (Geography) — by user lock; contact still in aside/CTAs/footer.

## Verdict

**Safe to push** the product files above. No copy/schema fire. No type errors. Visual: spot-check About + one short page (e.g. Fees) at desktop width after deploy for 80vh feel.
