#!/bin/bash
# Switch the homepage between saved versions. Touches only the files listed below.
#   before = the site as it was before Claude's edits on 2026-12-24 (includes your uncommitted form work)
#   live   = the version committed at bab242e (what astonslaw.com ran that day)
#   new    = the rebuilt homepage, Old Bailey version
#   accordions = the rebuild with the six accordions in section 2
#   soft   = the Old Bailey version before the sharper photo
#   star   = the first rebuild, with the large logo star
#   plain  = the rebuild before the visual pass (cards, tiles, Lady Justice crop)
#   boxes  = the visual pass with bordered cards, tiles and chips
#   rules  = no boxes, ink rules and tinted tags, before the bigger type
#   newspaper = bigger bold serif type, black rules, dome crop (before option B)
#   panels = option B (Fraunces 500, Plex, soft panels) with the Old Bailey photo, before the Thames swap
#   thames = Thames hero, navy banner, before the grey reviews band and about links
#   about  = grey reviews band, offence panels, about links, before the hero was stripped
set -euo pipefail
cd "$(dirname "$0")/../.."
MODE="${1:-}"; R=.project/homepage-rebuild-2026-12-24/restore
case "$MODE" in before) T=before-claude;; live) T=live;; new) T=new;; plain) T=new-v4;; boxes) T=new-v5;; rules) T=new-v6;; newspaper) T=new-v7;; panels) T=new-v8;; thames) T=new-v9;; about) T=new-v10;; star) T=new-v1;; soft) T=new-v2;; accordions) T=new-v3;; *) echo "Use: before, live, new, plain, boxes, rules, newspaper, panels, thames, about, accordions, soft or star"; exit 1;; esac
[ -f "$R/$T.tgz" ] || { echo "No saved copy: $T"; exit 1; }
SHARED="app/page.tsx app/preview-styles.css components/sections/HomeHero.tsx components/sections/LeadHeroCtas.tsx components/site/SiteBehaviour.tsx lib/styleguide-spec.ts content/sections/home.html"
NEW="app/home-page.css app/home-before/page.tsx components/home/HomePage.tsx components/home/HomeSituations.tsx components/home/HomeReviews.tsx components/home/HomeCallback.tsx lib/home-page.ts public/images/hero-old-bailey-1800.webp public/images/hero-old-bailey-960.webp public/images/old-bailey-lady-justice-640.webp public/images/old-bailey-dome-880.webp public/images/home-thames-1800.webp public/images/home-thames-960.webp"
# Keep whatever is there now, so no work is lost
K="$R/auto-$(date +%Y%m%d-%H%M%S).tgz"; L=""; for f in $SHARED $NEW; do [ -f "$f" ] && L="$L $f"; done; tar -czf "$K" $L
if [ "$MODE" = new ] || [ "$MODE" = plain ] || [ "$MODE" = boxes ] || [ "$MODE" = rules ] || [ "$MODE" = newspaper ] || [ "$MODE" = panels ] || [ "$MODE" = thames ] || [ "$MODE" = about ] || [ "$MODE" = star ] || [ "$MODE" = soft ] || [ "$MODE" = accordions ]; then rm -f components/home/HomeSituations.tsx; tar -xzf "$R/$T.tgz"; else tar -xzf "$R/$T.tgz" $SHARED; for f in $NEW; do rm -f "$f"; done; rmdir app/home-before components/home 2>/dev/null || true; fi
rm -rf .next/types .next/dev/types  # generated files; stale ones break the type-check
echo "Homepage is now: $MODE (previous state kept in $K)"
