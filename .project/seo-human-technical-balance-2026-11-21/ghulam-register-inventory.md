# Ghulam Humayun — register facts vs site (CRO filter)

**Sources checked:** BSB Barristers’ Register (live 2026-11-21); Law Society Find a Solicitor URL (bot-blocked this session — not fully read); existing Astons HTML/schema.  
**Filter:** Only what helps a scared caller / instructing solicitor **trust and call** — not a CV wiki.

---

## A. BSB Register (authoritative now)

URL: `https://www.barstandardsboard.org.uk/barristers-register/0A9C84A0E6BE3846C117FA4B4290EAD2.html`

| Field | Register says |
|-------|----------------|
| Name | **Mr Ghulam Rasul Humayun** |
| Status | Practising |
| Current practising status | **Employed** ⚠️ |
| Date of call | **Mar 2018** |
| Inn | **Inner Temple** |
| Practising certificate | 01/04/2026–30/04/2027 |
| Primary address / switchboard | None listed |
| Rights of audience | Full |
| Public Access | **Yes** |
| Conduct of litigation | **Yes** |
| Areas of practice | Crime, Other |
| Youth Courts registration | **Yes** |
| Other entitlements listed | Admin of oaths; Immigration work; Probate activities; Reserved instrument activities |
| Disciplinary findings (current) | None on Register |

⚠️ **Employed** on the Register vs chambers/self-employed framing on the site — confirm with client before publishing practising-status wording. Do not invent an explanation.

---

## B. Law Society Find a Solicitor (screenshot 2026-11-21)

URL: `https://solicitors.lawsociety.org.uk/person/13176/ghulam-humayun`

| Field | Profile shows |
|-------|----------------|
| Name | Ghulam Humayun |
| SRA ID | **371885** |
| Status label | SRA Regulated |
| Phone | **020 3995 4480** (not Astons `07922 247 999`) |
| Email | Present (hidden behind Show) |
| Languages | **Bengali**, English |
| Practice areas listed | Advocacy; Crime – fraud; Crime – general; Conveyancing – residential; Immigration – general |
| On those crime/advocacy rows | **Criminal Litigation Accredited**; **Higher courts rights – criminal Accredited** |
| Accreditations panel | Law Society Accredited – Criminal Litigation (+ SRA mark) |

### CRO read vs wiki

| Use | Don’t use |
|-----|-----------|
| Confirms site claim of Criminal Litigation + Higher Courts (criminal) accreditations (past solicitor track) | Don’t put **020 3995 4480** on astonslaw.com — wrong number for Astons Call path |
| Optional: SRA ID 371885 as historic verify link | Don’t present as **currently** “instruct this solicitor” if BSB practising status is barrister — keep **past tense** like litigation page already does |
| Optional: **Bengali** as one trust line if client wants that caller segment | Don’t import conveyancing / generic immigration as About bullets — not Astons Call spine |
| | Don’t slap Law Society accreditation **logos** as current barrister badges without BSB/ASA-safe wording (held as solicitor / previously accredited) |

---

## C. Already on Astons (where)

| Fact / claim | Where it lives |
|--------------|----------------|
| Practice of Ghulam Humayun; defence + CPS; solicitor 2007 → Bar; DA + litigation | `/about` (short) |
| Credentials bullets (BSB, DA, litigation, solicitor 2007, CPS) | `/about` |
| Deeper dual-qualified story: SRA Criminal Litigation + Higher Courts Advocacy; duty rotas Maidstone, West Malling, Newham, Barking; ~two decades litigation | **`/authorised-to-conduct-litigation`** (main bio depth) |
| Bar number **69956** | Litigation page |
| BSB Register link | `/about`, litigation page, schema `Person.sameAs` |
| Person schema name `Ghulam Humayun` (not Rasul) | `app/layout.tsx` |
| Byline default Ghulam Humayun | insights |
| Youth crimes as a **practice area** | Site nav / PA — not tied to “Youth Courts Registration: Yes” on About |
| Call CTAs on About | Hero + aside (Vercel: About can produce `call_click`) |

**Not on About today:** date of call, Inn, Youth Courts registration, full legal name “Rasul”, bar number (only on litigation page).

---

## D. CRO-only candidate adds (for you to pick)

### On `/about` only (highest CRO fit for name searchers)

| Add? | Item | Why CRO | Wiki risk |
|------|------|---------|-----------|
| **Strong** | Call **Mar 2018** + **Inner Temple** | What solicitors/name-searchers expect on a barrister profile; register-verified | Low if one line |
| **Strong** | Public Access **Yes** + Conduct of litigation **Yes** as scannable facts + existing BSB link | Trust + differentiator next to Call | Low |
| **Strong** | **Youth Courts registration** (one line) if youth work is offered | Matches Youth Crimes PA + register | Low |
| **Strong** | Pull **one short** dual-qualified / duty-rota beat from litigation page (or link “why litigation” → that page) | About is thin; litigation already converts the story — avoid duplicating a novel | Medium if you paste the whole section |
| **Maybe** | Bar number 69956 | Verifiable ID | Low |
| **Maybe** | `sameAs` + visible link to Law Society person URL **if** page still proves solicitor history | Backs “was a solicitor” for dual-qualified CRO | Only if page is accurate/current |
| **Avoid** | Probate / reserved instruments / admin of oaths laundry list | Register noise; not your call path | High wiki |
| **Avoid** | Immigration entitlement dump unless immigration is a live CRO offer | Dilutes crime Call intent | High |
| **Avoid** | Portrait / face video | Project hard ban | — |
| **Avoid until confirmed** | Explaining “Employed” status | Could confuse or mislead | Compliance |

### Other pages?

| Page | CRO add GH? |
|------|-------------|
| `/authorised-to-conduct-litigation` | Already has the deep GH story — **don’t wiki more**; optional: call year/Inn one-liner if missing |
| Home | Entity-first; at most keep existing “led by” style if already unlocked — **no bio dump** |
| Guides / insights | Byline already Ghulam — enough; body stays situation→Call |
| Practice areas | Entity-first; no per-page GH essays |
| Police station / fees | Product + Call; GH name only if it shortens path to trust (usually link to About) |

**Recommendation shape (not an order):** Concentrate new register-backed facts on **`/about`** beside Call; point About → litigation for the dual-qualified proof; don’t spray GH sitewide.

---

## E. Gaps vs registers (fact check for unlock)

| Site says / omits | Register / notes |
|-------------------|------------------|
| Omits call year & Inn | BSB: Mar 2018, Inner Temple — **safe to add if you unlock exact strings** |
| Omits Youth Courts registration | BSB: Yes — **CRO-relevant** given Youth Crimes offer |
| Uses “Ghulam Humayun” | BSB full name includes **Rasul** — optional; searchers use Ghulam Humayun |
| Solicitor 2007 + duty rotas + SRA tickets | Not on BSB page (expected) — confirm via Law Society/SRA/client before expanding |
| Practising as chambers brand | BSB shows **Employed** + no practice address — **client must reconcile** before any status copy |

---

## F. Decision prompts for you

1. Unlock exact About lines for: call / Inn / youth courts / PA+litigation scannable?  
2. Law Society page: still valid proof of solicitor history? Add link to `sameAs` + About?  
3. Other pages: none / litigation one-liner only / something else?  
4. “Employed” on BSB: ignore on site / clarify with client first?
