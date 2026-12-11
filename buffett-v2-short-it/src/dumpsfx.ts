import {BEATS, POP_AT} from './short/BeatsShort';
import * as fs from 'fs';
const ev: [number, string][] = [];
BEATS.forEach((b, i) => {
	const o: any = b.o ?? {};
	const p: any = b.p ?? {};
	if (i > 0 && b.tpl !== 'card') ev.push([b.at, 'whoosh']);
	if (b.tpl === 'card') { ev.push([b.at, 'swell']); for (let k = b.at + 6; k < b.at + (p.typeEnd ?? 40); k += 3) ev.push([k, 'type']); }
	if (o.stamp) ev.push([b.at + 6, 'thud']);
	if (o.slam) ev.push([b.at + (o.slamAt ?? 6), 'stamp']);
	if (o.tag) ev.push([b.at + (o.tagAt ?? 6), 'pop']);
	if (b.tpl === 'counter') { const s0 = b.at + (p.at ?? 0); for (let k = s0; k < s0 + (p.dur ?? 24); k += 2) ev.push([k, 'tick']); ev.push([s0 + (p.dur ?? 24), 'ching']); }
	if (b.tpl === 'board') for (const it of p.items) if (it.at >= 0) ev.push([b.at + it.at, 'pin']);
	if (b.tpl === 'rank') { ev.push([b.at + p.houseAt, 'pop']); ev.push([b.at + p.ringsAt, 'pop']); ev.push([b.at + p.ringsAt + 6, 'pop']); }
	if (b.tpl === 'method') for (const k of p.at) ev.push([b.at + k, 'pop']);
	if (b.tpl === 'snowball') ev.push([b.at, 'rumble']);
});
ev.push([POP_AT, 'pop']); ev.push([POP_AT + 26, 'click']);
fs.writeFileSync('out/sfx.json', JSON.stringify(ev.sort((a, b) => a[0] - b[0])));
console.log(ev.length, 'events');
