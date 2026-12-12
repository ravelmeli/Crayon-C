# Reference analysis — Paper Billions (2 videos, Dec 2026)

Videos analysed (downloaded by the user, kept only in the session scratchpad, not in the repo):
- A: 23:43 (Elon Musk / SpaceX / Tesla story)
- B: 21:02 "How Oracle Got Trapped by OpenAI"

## Measured numbers (reference vs ours)

| Metric | Ref A | Ref B | Ours |
|---|---|---|---|
| Hard cuts per minute (scene detector) | 11.3 | 8.7 | ~20 (Parmalat 2.9 s/beat, many auto punch-ins) |
| Median shot length | 3.4 s | 4.7 s | ~2.5–3 s |
| Mean luma (0–255) | 110 | 128 | 63–113 (Shorts 63–99) |
| Integrated loudness | -14.9 LUFS | -15.0 LUFS | -16.6 to -18.1 LUFS |
| Loudness range (LRA) | 3.6 LU | 3.8 LU | 5.8 LU |
| Silences > 0.4 s at -50 dB | 1 | 1 | 126 (Parmalat) |
| Audio floor between phrases | ~-36 dB (music bed) | ~-36 dB | digital silence |
| Cuts with a high-frequency SFX spike | 40% | 31% | 0% |
| Black text/chapter cards | 46 | 32 | similar usage |

## Takeaways
1. Continuous music bed ~16–20 dB under the voice, never silence; SFX (whoosh/pop) on about a third of cuts; mastered loud (-15 LUFS) and compressed.
2. Fewer hard cuts but longer shots with movement inside: camera pans across the board, push-ins, crane moves in 3D, character expressions/mouths changing.
3. Fade-through-black around chapter cards (≈0.5 s fade out, card held ~3–4 s, fade in).
4. Bright, warm image (luma 110–128): cork/paper/wood textures, gradient skies, warm grade.
5. Recurring investigation board + host character + persistent mechanical ticker (ORCL price) and date flags.
6. Big literal metaphors (dynamite with a fuse running across a map of days, scales, pile of debt, money burning).
7. Real 3D hero shots (scaffold tower with crane move, yacht/island aerials, globe grid) with toon shading; 2D characters inside.
8. Quotes shown as styled text in the scene ("PLEASE TAKE OUR MONEY"), documents/tweets as cards.
9. Mid-video sponsor/CTA segment and end card with link/QR; subscribe pop-up.

## Improvement plan for our engine (priority order)
1. Audio pipeline: music bed + auto-ducking under VO, SFX on cuts/stamps/counters/typing, loudnorm to -14/-15 LUFS.
2. Brightness/warmth: lighter backgrounds, textures, gradient skies, softer vignette; QA target luma ≥ 100.
3. Fewer auto punch-in cuts; more in-shot motion (pans, push-ins, focus pulls); fades around chapter cards.
4. Investigation board hub + host character + persistent ticker/date flags.
5. One big metaphor per chapter.
6. 2.5D first (perspective planes, real shadows, depth blur, flip counters), then 1–2 true 3D hero shots per video with @remotion/three.
7. Subscribe pop-up + end card.

## Reference C (3rd video, 22:53) — "Why Warren Buffett was so important" (same channel)
Measured: 11.2 cuts/min, median shot 3.8 s, mean luma 98.8 (darker, more night/drama scenes), -14.9 LUFS, LRA 3.5, music bed floor ~-35 dB, SFX on ~40% of cuts.
New devices vs A/B:
- Magnifying-glass lens: a circular lens held by a character shows another scene inside (2008 crash in flames) — used as transition/insert.
- Narrator anchor: the subject in an armchair framed by a porch window, revisited (cold open, recap).
- Price tag on the object itself ("$31,500 · 1958" hanging from the Omaha house) — same idea as our v4 tag.
- Scrapbook / photo-album pages (polaroids), sewing-pattern + newspaper clippings collage on cork.
- Dramatic lighting: glowing cash tower "$350B" under a spotlight at night, neon city, red Fed seal cracking.
- Foreground silhouettes (backs of heads in a classroom/auditorium) for depth; big crowds.
- Triptych panels (same character three times), chalkboard lessons ("BUY $1 FOR 50¢").
- Balance: bright day scenes alternate with dark night scenes (mean luma ~100), not uniformly bright.
