# Crayon-C — documentary video channel "Matita Nera"

Channel name: **Matita Nera** (use it in subscribe pop-ups, end cards, CTAs).

Videos are made with the "2D Documentary Video Engine" skill (stick-figure documentaries in code, Remotion).
Each video lives in its own folder (e.g. `nvidia-doc/`).

## Channel preferences
- Alternate topics from one video to the next: one **news** video (recent story), then one **evergreen** video (frauds, heists, collapses, strange places…), and so on.
- Audience: the Nvidia video was remade for an **Italian** audience (script in Italian). Ask which language/audience for each new video if not stated.
- Default pace: Fast.
- Rendering: do NOT send a low-res preview for review. Once the storyboard is done, render the final 1080p MP4 directly and deliver it (user request, Nov 2026).

## Production standard v2 (Dec 2026, from Paper Billions reference analysis — see docs/analisi_riferimento_paper_billions.md)
- Pilot: `buffett-v2-short-it/` (Buffett Short remade). Reuse its `src/v2/` (board+host `HO`, YearTicker HUD, Snowball, SubscribePop, House3D via @remotion/three — render with `--gl=angle`, ~5 s/frame for 3D at 1080p) and `audio_v2.py` (procedural music bed + SFX from `src/dumpsfx.ts` events; mix: VO compressed, music sidechain-ducked, loudnorm ≈ -15 LUFS).
- Light warm theme (target mean luma ≥ 100), entry settle-zoom + blur on cuts, card fade-in, end CTA.
- SFX scheme (user spec): `whoosh-short` 40% on chapter/section changes; `click-soft` 25% between beats; `impact-bass` on the hook (~5 s); `pop` and `ping` on numbers/lists/reveals; `sparkle` on idea/lesson moments; `notification` on the final call to action (and the subscribe pop-up). Implemented in `buffett-v2-short-it/src/dumpsfx.ts` + `audio_v2.py` (synthesized).

## History
1. "Why Nvidia Would Fail Without Jensen Huang" — news, English, 1 min (`nvidia-doc/`).
2. Same topic, Italian, 5 min — project `nvidia-it/` (script `nvidia-it/docs/script.md`, cleaned VO `nvidia-it/public/vo_it.wav`) — rendered 1080p, 5:40, 128 beats. 
3. "L'italiano che rubò la Gioconda dal Louvre" — evergreen, Italian, 10 min — project `gioconda-it/` (script `gioconda-it/docs/script.md`, VO with chapter gaps `gioconda-it/public/vo.wav`) — rendered 1080p, 10:22, 212 beats. 
4. "Il videogioco che ha incassato 3,8 miliardi in un giorno" (GTA VI) — news, Italian, 10 min — project `gta6-it/` (script `gta6-it/docs/script.md`, VO with gaps `gta6-it/public/vo.wav`, 8:57, 180 beats) — rendered 1080p.
5. "Il buco da 14 miliardi che nessuno vedeva" (Parmalat) — evergreen, Italian, 10 min — project `parmalat-it/` (script `parmalat-it/docs/script.md`, VO with gaps `parmalat-it/public/vo.wav`, 10:13, 210 beats) — rendered 1080p.
6. Short "1.000 miliardi in un giorno: il CEO di Nvidia è tornato" — news, Italian, 9:16 (1080x1920), 1:32 — project `nvidia-short-it/` (vertical engine in `src/short/`: 16:9 scenes cropped to 9:16 + native captions/cards/counters; VO `public/vo.wav`) — rendered.
7. Short "L'italiano che ha dato il nome alla truffa più famosa del mondo" (Carlo Ponzi) — evergreen, Italian, 9:16, 1:27 — project `ponzi-short-it/` (same vertical engine + `src/short/PonziTpl.tsx`: Boston 1920 set, coupon/arbitrage/pyramid/bars/ship inserts) — rendered.
8. Short "Energia +32% in un anno: perché la tua bolletta pesa così tanto" — news, Italian, 9:16, 1:22 — project `bollette-short-it/` (vertical engine + `src/short/BollTpl.tsx`: home/TV set, bill, Hormuz map, one-price, winter, offers inserts; Istat 30 Nov 2026 data) — rendered.
9. Short "Il colpo del secolo ad Anversa… rovinato da un panino" (Notarbartolo, 2003) — evergreen, Italian, 9:16, 1:29 — project `anversa-short-it/` (vertical engine + `src/short/AnvTpl.tsx`: Diamond Centre facade, vault with safe-deposit boxes, E19 woods; security checklist, diamonds, trash bag, sandwich inserts) — rendered.
10. Short "Viveva nella stessa casa da 60 anni. Era uno degli uomini più ricchi del mondo." (Warren Buffett, died 1 Dec 2026) — news, Italian, 9:16, 1:19 — project `buffett-short-it/` (vertical engine + `src/short/BufTpl.tsx`: Omaha house day/night, Berkshire mill; rank (rings/house) and method inserts) — rendered.
11. Short "L'uomo che vendette la Torre Eiffel" (Victor Lustig, 1925) — evergreen, Italian, 9:16, 1:24 — project `eiffel-short-it/` (vertical engine + `src/short/EifTpl.tsx`: Eiffel Tower set, Hôtel de Crillon salon, Alcatraz cell; forged-letter, cash, route-map inserts) — rendered.
12. Short "La BCE sta per alzare i tassi: quanto sale il tuo mutuo?" — news, Italian, 9:16, 1:18 — project `bce-short-it/` (vertical engine + BollTpl + `src/short/BceTpl.tsx`: ECB tower day/night, Euribor chart; car/brake, chain, mortgage-rate inserts; ECB meeting 17 Dec 2026 = expected hike, not yet decided) — rendered.
13. Short "Tulipomania: quando un bulbo costava come una casa" (1637) — evergreen, Italian, 9:16, 1:19 — project `tulipani-short-it/` (vertical engine + `src/short/TulTpl.tsx`: tulip field + windmill, Amsterdam canal, tavern/Haarlem auction, tulip-price chart; tulip/virus, contract, price-drop, book inserts) — rendered. Next: news.
15. Parmalat **v3 excerpt** (first 2:05, 16:9) — `parmalat-v3-it/` — all reference upgrades: blush + smug/puff expressions, haze on far layers + sun glow + dust, handwritten bottom-left captions (replace yellow tags/strips), board16 + host, 3D cracked milk carton (recurring motif) under the title, year ticker, cut settle-zoom/blur, chapter/card fades, Matita Nera pop-up + end CTA, two-mood music (tense cold open → warm CH1) + user SFX scheme; luma 151, -14.9 LUFS.
16. Parmalat **v4 excerpt** (first 2:05, 16:9) — `parmalat-v4-it/` — v3 + richer color (saturate/contrast, less haze), numbers in-world (cracked carton with swinging price tag, queue of savers with counting sign), dressed sets (`src/v2/V4Parts.tsx` DRESS: posters, crates with sleepy eyes, cabinets, lamps, bunting…), active staging (held crate/cash/papers, over-the-shoulder foreground), new shot types (map of Italy with truck routes, top-down desk fax, stage spotlight carton), iris + whip transitions, story tag 'IL BUCO' (top-left), neon 3D supermarket aisle title; luma 134, -15 LUFS. 
14. Buffett Short **v2** (all improvements) — `buffett-v2-short-it/out/buffett_short_it_9x16_v2.mp4`, 1:19, luma 127, -15 LUFS, music+SFX, 3D house shots.
17. Parmalat **v5 excerpt** (first 2:05, 16:9) — `parmalat-v5-it/` — v4 + ref-C items (`src/v2/V5Parts.tsx`): day/night alternation (`mood: 'night'` + lamp light pools `lights`), window light rays (`rays`), blurred foreground silhouettes (`fg`), material pass on all sets (wall shading, AO at floor, floor gradient), magnifying-glass lens insert (`lens`: base + inner template), narrator anchor (Tanzi in armchair at window, day/night), photo album, triptych, chalkboard lesson, real paper map of Italy (lon/lat, routes to cities), word/letter-driven lip-sync (`lib.ts mouthAt`). **Use v5 as the standard for the next videos.** Real SFX/music files: still synthesized (waiting for user files).
