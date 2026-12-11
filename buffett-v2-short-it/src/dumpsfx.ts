import {BEATS, POP_AT} from './short/BeatsShort';
import * as fs from 'fs';
// SFX scheme (user spec): whoosh-short 40% on section/chapter changes; click-soft 25% between beats;
// impact-bass on the hook (~5 s); pop & ping on numbers/lists/reveals; sparkle on idea/lesson moments;
// notification on the final call to action.
const ev: [number, string][] = [];
const SECTION = new Set(['board', 'house3d', 'snowball', 'card']);
BEATS.forEach((b, i) => {
	const o: any = b.o ?? {};
	const p: any = b.p ?? {};
	if (i > 0) ev.push([b.at, SECTION.has(b.tpl) ? 'whoosh' : 'click']);
	if (o.slam) ev.push([b.at + (o.slamAt ?? 6), 'pop']);
	if (o.stamp) ev.push([b.at + 6, 'pop']);
	if (b.tpl === 'counter') ev.push([b.at + (p.at ?? 0) + (p.dur ?? 24), 'ping']);
	if (b.tpl === 'board') for (const it of p.items) if (it.at > 0) ev.push([b.at + it.at, 'pop']);
	if (b.tpl === 'rank') { ev.push([b.at + p.houseAt, 'pop']); ev.push([b.at + p.ringsAt, 'ping']); }
	if (b.tpl === 'method') p.at.forEach((k: number, j: number) => ev.push([b.at + k, j === 2 ? 'sparkle' : 'pop']));
	if (b.tpl === 'snowball') ev.push([b.at + 6, 'sparkle']);
	if (b.tpl === 'vskit' && (p.mB ?? []).includes('sparkles')) ev.push([b.at + 10, 'sparkle']);
	if (b.tpl === 'card' && o.cta) ev.push([b.at + 20, 'notification']);
});
ev.push([150, 'impact']); // hook ~5 s
ev.push([POP_AT, 'notification']);
fs.writeFileSync('out/sfx.json', JSON.stringify(ev.sort((a, b) => a[0] - b[0])));
console.log(ev.length, 'events');
