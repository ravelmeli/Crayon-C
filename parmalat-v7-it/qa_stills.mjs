// QA: node qa_stills.mjs <outdir> <frame> <frame> ...  (renders 0.4x PNG stills with one bundle)
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'path';
const root = process.cwd();
const frames = process.argv.slice(3).map(Number);
const out = process.argv[2];
const serveUrl = await bundle({entryPoint: path.join(root, 'src/index.ts')});
const comp = await selectComposition({serveUrl, id: 'PmlV3', inputProps: {muted: true}, chromiumOptions: {gl: 'angle'}});
for (const f of frames) {
  await renderStill({serveUrl, composition: comp, frame: f, output: `${out}/s_${String(f).padStart(4,'0')}.png`, scale: 0.4, chromiumOptions: {gl: 'angle'}, inputProps: {muted: true}});
  console.log('ok', f);
}
