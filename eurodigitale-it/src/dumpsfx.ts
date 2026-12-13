import {BEATS_PML} from './scenes/BeatsPml';
import {EXCERPT_END, EXCERPT_TOTAL, POP_AT} from './scenes/VideoPml';
import * as fs from 'fs';
const ev: [number, string][] = [];
const SECTION = new Set(['board16', 'carton3d', 'chapter', 'card', 'mapItaly', 'topDesk', 'tagCarton', 'anchor', 'lens']);
let firstCard = false; // euro digitale: impact on the hook (POS beep) instead
let hook = true;
BEATS_PML.filter((b) => b.at < EXCERPT_TOTAL).forEach((b, i) => {
	const p: any = b.p ?? {};
	if (i > 0) ev.push([b.at, 'click']); // user: no more whoosh (Dec 2026)
	if (b.tpl === 'card' && firstCard) { ev.push([b.at + 4, 'impact']); firstCard = false; }
	if (p.slam) ev.push([b.at + (p.slamAt ?? 6), 'stamp']);
	if (b.tpl === 'counters') for (const it of p.items) ev.push([b.at + it.at + (it.dur ?? 30), 'ping']);
	if ((b.tpl === 'tagCarton' || b.tpl === 'queue') && p.to) ev.push([b.at + p.at + (p.dur ?? 24), 'ping']);
	if (b.tpl === 'mapItaly') { ev.push([b.at + Math.max(2, p.pinAt ?? 6), 'pop']); (p.routes ?? []).forEach((_: any, k: number) => ev.push([b.at + (p.routeAt ?? 10) + k * 8 + 30, 'pop'])); }
	if (b.tpl === 'lens') ev.push([b.at + 22, 'sparkle']);
	if (b.tpl === 'album') for (const ph of p.photos) ev.push([b.at + ph.at + 2, 'pop']);
	if (b.tpl === 'triptych') for (const pn of p.panels) ev.push([b.at + pn.at + 2, 'pop']);
	if (b.tpl === 'chalk') { for (const st of p.steps) ev.push([b.at + st.at + 2, 'click']); ev.push([b.at + p.steps[p.steps.length - 1].at + 10, 'sparkle']); }
	if (b.tpl === 'stageCarton') ev.push([b.at + 8, 'sparkle']);
	if (b.tpl === 'topDesk') ev.push([b.at + 26, 'paper']);
	if (b.tpl === 'board16') for (const it of p.items) if (it.at > 0) ev.push([b.at + it.at, 'pop']);
	if (hook && p.st?.ok) { ev.push([b.at + 2, 'impact']); ev.push([b.at + 2, 'ping']); hook = false; }
	if (b.tpl === 'route') { ev.push([b.at + 10, 'pop']); ev.push([b.at + 66, 'ping']); }
	if (b.tpl === 'coffee') { if ((p.cutAt ?? 18) < 9999) ev.push([b.at + (p.cutAt ?? 18), 'pop']); else ev.push([b.at + 4, 'pop']); if (p.free) ev.push([b.at + (p.freeAt ?? 30) + 14, 'sparkle']); }
	if (b.tpl === 'wallet') { if (p.offline) { ev.push([b.at + 26, 'pop']); ev.push([b.at + 46, 'ping']); } else { ev.push([b.at + 4, 'pop']); for (const t of p.tags ?? []) ev.push([b.at + t.at, 'pop']); } }
	if (b.tpl === 'capJar') ev.push([b.at + 46, 'ping']);
	if (b.tpl === 'timeline') for (const st of p.steps) if (st.at >= 0 && st.at < 9999) ev.push([b.at + st.at + 2, 'pop']);
	if (b.tpl === 'coin3d') ev.push([b.at + 6, 'sparkle']);
	if (b.tpl === 'letter' && p.slam) ev.push([b.at + p.slamAt, 'stamp']);
	if ((Array.isArray(p.A) ? p.A : []).some((a: any) => (a.marks ?? []).includes('sparkles')) || String(p.st?.board ?? '').includes('STAR')) ev.push([b.at + 8, 'sparkle']);
});
ev.push([POP_AT, 'notification']);
ev.push([EXCERPT_END + 6, 'notification']);
fs.writeFileSync('out/sfx.json', JSON.stringify(ev.filter((e) => e[0] < EXCERPT_TOTAL).sort((a, b) => a[0] - b[0])));
console.log(ev.length, 'events');
