# Build — Euro digitale (IT, 16:9, standard v6)

- VO: `public/vo.wav` (TTS by user, 7:56; chapter gaps inserted: title 4.6 s, chapters 2.5 s) → `src/timings.json` (Whisper small, it).
- Engine: copy of `parmalat-v6-it/src` + `src/v2/EurParts.tsx` (bar, ECB tower, EU room, Lisbon; cast BA/AN/GI/CI/LG; inserts route, coffee, wallet, capJar, timeline, run; 3D coin title).
- Beats: `src/scenes/BeatsPml.tsx` (101 beats, ~12 cuts/min, one-shot conversations).
- Render: `npx remotion render src/index.ts PmlV3 out/video.mp4 --gl=angle --props='{"muted":true}'`
- Music (not committed, regenerate): `MOOD=tense python3 audio_v2.py out/sfx.json 70 out/m_tense.wav /tmp/x.wav 11`, `MOOD=warm python3 audio_v2.py out/sfx.json 502 out/m_warm.wav /tmp/y.wav 7`, crossfade at 58 s → `public/music.wav`.
- SFX/ambience: `npx tsx src/dumpsfx.ts && npx tsx src/dumpamb.ts && <earshot venv>/python earshot_mix.py out/sfx.json out/amb.json 500.67 out/sfx.wav out/amb.wav` (library in `../parmalat-v6-it/sfx_earshot/`).
- Mix: VO compressed + music 0.42 sidechain-ducked + sfx + amb → loudnorm -14.5 LUFS.
