# Ignore-list v1 (for scoreboard splits only)

Tag a query as **junk** if it matches any rule below. Junk rows are **not deleted** — they are excluded from “non-junk CTR” success metrics.

## Rules (order matters)

1. **US spell / jurisdiction** — query contains: `defense`, `attorney`, or `dui`  
2. **White collar SERP junk** — query contains: `white collar`  
3. **Solicitor head (profession mismatch)** — query contains any of:  
   - `criminal defence solicitors` / `criminal defense solicitors`  
   - `criminal solicitors` / `criminal law solicitors`  
   - `crime solicitors` / `serious crime solicitors` / `assault solicitors`  
   - `youth crime solicitors` / `armed robbery solicitors`  
   - `police station solicitors` / `bail offences solicitors` / `general crime solicitors` / `crown court solicitors`  
   - and query does **not** contain `aston`  
4. **Other solicitor** — contains `solicitor`, not `aston`, and not already kept as London/firm research (optional keep: `london` + solicitor / `firms` — still weak CTR; treat as soft-keep for now)

Everything else = **keep** (brand, police/arrest situational, timescales, lawyer without US spell, etc.).

## Do not use ignore-list to

- Rewrite pages to “win” junk queries  
- Change schema  
- Panic when junk share is high — that’s the diagnosis
