# Practice area expansion roadmap

**Set 2026-12-19.** Master list of current and planned practice-area pages, ranked by **police station potential** (arrests and voluntary interviews under caution where people urgently instruct privately).

**Status:** Planning document. Nothing below is unlocked or built until researched, drafted, and approved per `.project/NEW-PAGE-PLAYBOOK.md`. Before building any batch, check Google Search Console demand and cut topics with none.

**Out of scope (do not add):** appeals, POCA / confiscation, regulatory, extradition, immigration, family, civil litigation, licensing.

---

## Current state (19 Dec 2026)

- **8 parent pages (Level 1):** `criminal-defence`, `violent-crimes`, `driving-offences`, `drug-offences`, `fraud`, `sexual-offences`, `youth-crimes`, `inquests`
- **13 second-level pages (Level 2):** 6 under `violent-crimes` (including `armed-robbery` on localhost), 4 under `driving-offences`, 3 under `drug-offences`
- **1 third-level page (Level 3):** `violent-crimes/armed-robbery/sentencing` (on localhost)
- **5 parent pages with 0 sub-pages:** `fraud`, `sexual-offences`, `youth-crimes`, `inquests`, `criminal-defence`

---

## Full expansion tree

All new slugs follow `.project/URL-SLUG-RULES.md` (1–4 words, lowercase, hyphens, no filler, no repeating parent folder). Do **not** rename already-live URLs (e.g. `exceptional-hardship-special-reasons`) without a 301 redirect plan.

```
astonslaw.com/practice-areas
│
├── criminal-defence                              (live)
│   ├── burglary                                  (new)
│   │   └── sentencing                            (new, L3)
│   ├── theft                                     (new)
│   ├── criminal-damage                           (new)
│   ├── blackmail                                 (new)
│   └── perverting-course-of-justice              (new)
│
├── violent-crimes                                (live)
│   ├── abh                                       (live)
│   ├── gbh                                       (live)
│   │   └── sentencing                            (new, L3)
│   ├── knife-crime                               (live)
│   │   └── sentencing                            (new, L3)
│   ├── domestic-abuse                            (live)
│   │   └── restraining-orders                    (new, L3)
│   ├── robbery                                   (live)
│   ├── armed-robbery                             (localhost)
│   │   └── sentencing                            (localhost, L3)
│   ├── murder-manslaughter                       (new)
│   ├── common-assault                            (new)
│   ├── emergency-workers                         (new)
│   ├── public-order                              (new)
│   ├── harassment-stalking                       (new)
│   ├── firearms                                  (new)
│   └── non-fatal-strangulation                   (new)
│
├── driving-offences                              (live)
│   ├── drink-driving                             (live)
│   │   └── sentencing                            (new, L3)
│   ├── drug-driving                              (live)
│   │   └── sentencing                            (new, L3)
│   ├── totting-up                                (live)
│   ├── exceptional-hardship-special-reasons      (live)
│   ├── dangerous-driving                         (new)
│   │   └── sentencing                            (new, L3)
│   ├── careless-driving                          (new)
│   ├── mobile-phone                              (new)
│   ├── no-insurance                              (new)
│   ├── failing-to-stop                           (new)
│   ├── failing-to-identify                       (new)
│   └── driving-while-disqualified                (new)
│
├── drug-offences                                 (live)
│   ├── possession-with-intent                    (live)
│   │   └── sentencing                            (new, L3)
│   ├── drug-supply                               (live)
│   │   └── sentencing                            (new, L3)
│   ├── county-lines                              (live)
│   │   └── modern-slavery-defence                (new, L3)
│   ├── possession                                (new)
│   ├── importation                               (new)
│   ├── production                                (new)
│   └── conspiracy-to-supply                      (new)
│
├── fraud                                         (live)
│   ├── false-representation                      (new)
│   │   └── sentencing                            (new, L3)
│   ├── money-laundering                          (new)
│   ├── benefit-fraud                             (new)
│   ├── tax-fraud                                 (new)
│   │   └── interview                             (new, L3)
│   ├── conspiracy-to-defraud                     (new)
│   └── cyber-fraud                               (new)
│
├── sexual-offences                               (live — rewrite needed)
│   ├── rape                                      (new)
│   │   └── sentencing                            (new, L3)
│   ├── sexual-assault                            (new)
│   ├── indecent-images                           (new)
│   ├── historic-allegations                      (new)
│   ├── grooming                                  (new)
│   ├── voyeurism-upskirting                      (new)
│   └── sexual-harm-orders                        (new)
│
├── youth-crimes                                  (live)
│   ├── youth-court                               (new)
│   │   └── sentencing                            (new, L3)
│   ├── grave-crimes                              (new)
│   ├── out-of-court-disposals                    (new)
│   └── referral-orders                           (new)
│
└── inquests                                      (live)
    ├── state-deaths                              (new)
    ├── deaths-in-custody                         (new)
    ├── medical-negligence                        (new)
    ├── workplace-deaths                          (new)
    ├── interested-person                         (new)
    └── conclusions                               (new)
```

---

## Priority order (ranked by police station potential)

### Tier 1 — Highest police station potential (start here)

Immediate arrests or voluntary interviews under caution with high reputational, career, or remand stakes.

1. `sexual-offences` (parent rewrite) + `sexual-offences/rape`
2. `sexual-offences/sexual-assault`
3. `sexual-offences/indecent-images`
4. `sexual-offences/historic-allegations`
5. `sexual-offences/grooming`
6. `violent-crimes/non-fatal-strangulation`
7. `violent-crimes/harassment-stalking` *(legacy `/offences/harassment-stalking-threats` redirect)*
8. `violent-crimes/common-assault` *(legacy `/offences/assault` redirect)*
9. `violent-crimes/murder-manslaughter` *(legacy `/offences/murder-manslaughter` redirect)*
10. `violent-crimes/firearms`

### Tier 2 — Strong police station / interview under caution potential

Frequent custody-suite arrests or advance-notice interviews (police, HMRC, DWP, Border Force).

11. `violent-crimes/public-order` *(legacy `/offences/public-order-offences-affray-riot` redirect)*
12. `violent-crimes/emergency-workers` *(legacy `/offences/violence-against-emergency-workers` redirect)*
13. `fraud/false-representation`
14. `fraud/money-laundering`
15. `fraud/tax-fraud` (+ `tax-fraud/interview`)
16. `fraud/benefit-fraud`
17. `criminal-defence/burglary`
18. `criminal-defence/theft`
19. `criminal-defence/blackmail`
20. `criminal-defence/perverting-course-of-justice`
21. `drug-offences/importation`
22. `drug-offences/production`
23. `drug-offences/conspiracy-to-supply`
24. `driving-offences/dangerous-driving`

### Tier 3 — Moderate police station potential

Mix of arrest/interview and postal requisition.

- `driving-offences/failing-to-stop`
- `driving-offences/driving-while-disqualified`
- `drug-offences/possession`
- `criminal-defence/criminal-damage`
- `fraud/conspiracy-to-defraud`, `fraud/cyber-fraud`
- `sexual-offences/voyeurism-upskirting`, `sexual-offences/sexual-harm-orders`
- `youth-crimes/*` (`youth-court`, `grave-crimes`, `out-of-court-disposals`, `referral-orders`)

### Tier 4 — Low / no police station stage (build last)

- Postal-requisition motoring: `careless-driving`, `mobile-phone`, `no-insurance`, `failing-to-identify`
- All Level 3 `.../sentencing` pages (build only where GSC shows real sentence-length demand)
- All `inquests/*` pages (Coroner's Court, no police station stage)
