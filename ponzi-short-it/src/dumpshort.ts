import {BEATS} from './short/BeatsShort';
import * as fs from 'fs';
fs.mkdirSync('out', {recursive: true});
fs.writeFileSync('out/beats.json', JSON.stringify(BEATS.map((b) => ({id: b.id, from: b.at, to: b.to, shot: b.d, tpl: b.tpl}))));
for (const b of BEATS) console.log(b.id, b.at, b.to, ((b.to - b.at) / 30).toFixed(1), b.tpl, b.d);
