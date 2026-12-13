// v7: event-based SFX (Style Bible): pop on appearances, ping ("ding") on numbers/reveals,
// stamp on slams, clicks only on ~10% of cuts + section changes. Target ≈ 15 events/min.
import {BEATS_PML} from './scenes/BeatsPml';
import {EXCERPT_END, EXCERPT_TOTAL, POP_AT} from './scenes/VideoPml';
import * as fs from 'fs';
const ev: [number, string][] = [];
const SECTION = new Set(['carton3d', 'chapter', 'card', 'board16']);
let sinceClick = 0;
let hook = false;
let plated = false;
BEATS_PML.filter((b) => b.at < EXCERPT_TOTAL).forEach((b, i) => {
	const p: any = b.p ?? {};
	const A: any[] = Array.isArray(p.A) ? p.A : [];
	sinceClick++;
	if (i > 0 && (SECTION.has(b.tpl) || (sinceClick >= 9 && b.tpl !== 'skit'))) { ev.push([b.at, 'click']); sinceClick = 0; }
	if (b.tpl === 'topDesk') { ev.push([b.at + 26, 'paper']); if (!hook) { ev.push([b.at + 26, 'impact']); hook = true; } }
	if (p.slam) ev.push([b.at + (p.slamAt ?? 6), 'stamp']);
	if (b.tpl === 'ledger') for (const r of p.rows) { if (r.stamp) ev.push([b.at + (r.sAt ?? r.at + 18), r.stamp === 'FINTO' ? 'stamp' : r.stamp === 'VERO' ? 'ping' : 'pop']); }
	if (b.tpl === 'counters') for (const it of p.items) ev.push([b.at + it.at + (it.dur ?? 30), 'ping']);
	if (['tagCarton', 'queue', 'crowd'].includes(b.tpl) && p.to) ev.push([b.at + p.at + (p.dur ?? 24), 'ping']);
	if (b.tpl === 'crowd') ev.push([b.at + 4, 'pop']);
	if (b.tpl === 'mapItaly') { ev.push([b.at + Math.max(2, p.pinAt ?? 6), 'pop']); if ((p.routes ?? []).length) ev.push([b.at + (p.routeAt ?? 10) + 30, 'ping']); }
	if (b.tpl === 'lens') ev.push([b.at + 22, 'sparkle']);
	if (b.tpl === 'album') for (const ph of p.photos) ev.push([b.at + ph.at + 2, 'pop']);
	if (b.tpl === 'triptych') for (const pn of p.panels) ev.push([b.at + pn.at + 2, 'pop']);
	if (b.tpl === 'chalk') { ev.push([b.at + p.steps[p.steps.length - 1].at + 10, 'sparkle']); }
	if (b.tpl === 'stageCarton') ev.push([b.at + 8, 'sparkle']);
	if (b.tpl === 'board16') p.items.filter((it: any, k: number) => it.at > 0 && k % 2 === 0).forEach((it: any) => ev.push([b.at + it.at, 'pop']));
	if (b.tpl === 'letter' && p.slam) ev.push([b.at + p.slamAt, 'stamp']);
	if (b.tpl === 'papers') ev.push([b.at + 2, 'paper']);
	if (b.tpl === 'scene' && A.some((a) => a.enter)) ev.push([b.at + 20, 'pop']);
	if (A.some((a) => (a.chg?.marks ?? a.marks ?? []).includes('sparkles'))) ev.push([b.at + (A.find((a) => a.chg)?.chg.at ?? 8), 'sparkle']);
	if (p.st?.plate && !plated) { ev.push([b.at + 6, 'ping']); plated = true; }
});
ev.push([POP_AT, 'notification']);
ev.push([EXCERPT_END + 6, 'notification']);
// de-duplicate events closer than 4 frames
const out = ev.filter((e) => e[0] < EXCERPT_TOTAL).sort((a, b) => a[0] - b[0]).filter((e, i, arr) => i === 0 || e[0] - arr[i - 1][0] >= 4 || e[1] !== arr[i - 1][1]);
fs.writeFileSync('out/sfx.json', JSON.stringify(out));
const cnt: Record<string, number> = {};
out.forEach((e) => (cnt[e[1]] = (cnt[e[1]] ?? 0) + 1));
console.log(out.length, 'events', (out.length / (EXCERPT_TOTAL / 1800)).toFixed(1), '/min', JSON.stringify(cnt));
