import React from 'react';
import {AbsoluteFill} from 'remotion';
import {camAt, Layer, Scene} from '../camera/Camera';
import {PALETTE, INK} from '../rig/outfits';
import {CAPS, HAND} from '../ui/Fonts';
import {clamp, easeIn, easeOut, lerp, LINES, prog} from '../lib';
import {countValue} from '../ui/Cards';
import {LightDisc, OUTLINE as O, Patterned, Sign} from '../sets/prims';
import {GpuCard, MapChina} from '../sets/Sets2';
import {ActorFromSpec, CAST, FEET, SETS} from '../scenes/Tpl2';
import {TEMPLATES2} from '../scenes/Tpl2';
import {Wrap} from '../scenes/Tpl';

export const VW = 1080;
export const VH = 1920;
const K = VH / 1080;

// ---------- 16:9 scene cropped into 9:16 (centre of the camera frame) ----------
export const Vert: React.FC<{children: React.ReactNode}> = ({children}) => (
	<div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transformOrigin: '0 0', transform: `translate(${VW / 2 - 960 * K}px,0px) scale(${K})`}}>{children}</div>
);

type P = {f: number; len: number; abs: number; p: any};

// ---------- vertical shot-reverse-shot skit ----------
// p.lines: [lineId, 'A'|'B'][]; camera cuts to whoever speaks.
const VSkit: React.FC<P> = ({f, len, abs, p}) => {
	const S = SETS[p.set];
	const segs: [number, 'A' | 'B'][] = p.lines;
	const startOf = (i: number) => (i === 0 ? -1e9 : Math.round((LINES[segs[i - 1][0]].endFrame + LINES[segs[i][0]].startFrame) / 2));
	let k = 0;
	for (let i = 0; i < segs.length; i++) if (abs >= startOf(i)) k = i;
	const [lineId, who] = segs[k];
	const xA = 1045;
	const xB = 875;
	const segStart = Math.max(0, startOf(k) - (abs - f));
	const lf = f - segStart;
	const cx = who === 'A' ? xA : xB;
	const c = camAt(lf, 60, {x: cx, y: 500, zoom: 2.15}, {x: cx, y: 495, zoom: 2.25}, {kind: 'creep'});
	const ln = LINES[lineId];
	const specA: any = {o: p.A, x: xA, v: '3q', m: true, e: p.eA ?? 'neutral', marks: p.mA, held: p.hA, tw: who === 'A' ? [ln.startFrame, ln.endFrame] : undefined};
	const specB: any = {o: p.B, x: xB, v: '3q', e: p.eB ?? 'deadpan', marks: p.mB, held: p.hB, tw: who === 'B' ? [ln.startFrame, ln.endFrame] : undefined};
	const els = [<ActorFromSpec key="a" a={specA} f={f} len={len} abs={abs} />, <ActorFromSpec key="b" a={specB} f={f} len={len} abs={abs} />];
	return (
		<Vert>
			<Wrap g={p.g ?? S.g}>
				<Scene cam={c} bg={S.bg}>
					<S.C f={abs} st={p.st} />
					<Layer>{who === 'A' ? [els[1], els[0]] : els}</Layer>
				</Scene>
			</Wrap>
		</Vert>
	);
};

// ---------- Capitol (Washington) ----------
const Capitol: React.FC<P> = ({f, len, abs, p}) => {
	const c = camAt(f, len, {x: 960, y: p.y ?? 470, zoom: p.z ?? 1.15}, {x: 960, y: (p.y ?? 470) - 10, zoom: (p.z ?? 1.15) * 1.1}, {kind: 'creep'});
	return (
		<Vert>
			<Wrap g="day">
				<Scene cam={c} bg="#BFD8E0">
					<Layer p={0.7}>
						<rect x={-400} y={-300} width={2700} height={1600} fill="#BFD8E0" />
						<g transform="translate(960,620)">
							<rect x={-420} y={-60} width={840} height={60} fill="#E8E2D4" {...O} />
							{Array.from({length: 9}).map((_, i) => (
								<rect key={i} x={-380 + i * 95} y={-260} width={30} height={200} fill="#F4F1EA" {...O} strokeWidth={3} />
							))}
							<rect x={-400} y={-290} width={800} height={40} fill="#E8E2D4" {...O} />
							<path d="M -220 -290 Q -220 -520 0 -540 Q 220 -520 220 -290 Z" fill="#F4F1EA" {...O} />
							<rect x={-10} y={-600} width={20} height={70} fill="#F4F1EA" {...O} strokeWidth={3} />
						</g>
						<Sign x={960} y={720} text={p.sign ?? 'WASHINGTON'} w={420} bg="#2C3E50" size={36} />
					</Layer>
					<Layer p={0.85}>
						<Patterned x={-700} y={690} w={3300} h={600} fill="#9AA6A0" pattern="tiles" cell={120} />
					</Layer>
					<Layer>{(p.A ?? []).map((a: any, i: number) => <ActorFromSpec key={i} a={a} f={f} len={len} abs={abs} />)}</Layer>
				</Scene>
			</Wrap>
		</Vert>
	);
};

// ---------- glowing GPU ----------
const ChipV: React.FC<P> = ({f, len}) => {
	const c = camAt(f, len, {x: 960, y: 500, zoom: 1.0}, {x: 960, y: 500, zoom: 1.15}, {kind: 'creep'});
	return (
		<Vert>
			<Wrap g="none">
				<Scene cam={c} bg="#0E1420">
					<Layer p={0.8}>
						<Patterned x={-400} y={-400} w={2800} h={1900} fill="#0E1420" pattern="panels" cell={90} />
					</Layer>
					<Layer>
						<LightDisc cx={960} cy={500} r={360} color={PALETTE.accent} o={0.45} />
						<GpuCard x={960} y={500} s={1.6} glow={1} label="CHIP IA" />
					</Layer>
				</Scene>
			</Wrap>
		</Vert>
	);
};

const ChinaV: React.FC<P> = ({f, len, p}) => {
	const c = camAt(f, len, {x: p.x ?? 1100, y: p.y ?? 500, zoom: p.z ?? 1.4}, {x: p.x ?? 1100, y: p.y ?? 500, zoom: (p.z ?? 1.4) * 1.1}, {kind: 'creep'});
	return (
		<Vert>
			<Wrap g="none">
				<Scene cam={c} bg="#14202E">
					<Layer>
						<MapChina f={f} stopT={easeOut(clamp((f - (p.stopAt ?? 20)) / 6))} />
					</Layer>
				</Scene>
			</Wrap>
		</Vert>
	);
};

// ---------- native vertical inserts ----------
const Bg: React.FC<{c: string}> = ({c}) => (
	<AbsoluteFill>
		<AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 38%, #FBF1DA 0%, #EBD9B2 50%, #C9AA7E 100%)'}} />
		<AbsoluteFill style={{background: c, opacity: 0.16, mixBlendMode: 'multiply'}} />
		<AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(120,90,50,0.10) 1.5px, transparent 1.6px)', backgroundSize: '22px 22px'}} />
	</AbsoluteFill>
);

const CardV: React.FC<P> = ({f, len, p}) => {
	const text: string = p.text;
	const typeLen = Math.max(8, (p.typeEnd ?? len - 12) - (p.typeStart ?? 0));
	const n = Math.floor(clamp((f - (p.typeStart ?? 0)) / typeLen) * text.length);
	return (
		<AbsoluteFill style={{background: '#000', alignItems: 'center', justifyContent: 'center'}}>
			<div style={{width: 900, fontFamily: HAND, fontWeight: 700, fontSize: p.size ?? 122, lineHeight: 1.15, color: '#fff', textAlign: 'center', position: 'relative'}}>
				<span style={{visibility: 'hidden'}}>{text}</span>
				<span style={{position: 'absolute', left: 0, top: 0, width: 900}}>{text.slice(0, n)}</span>
			</div>
		</AbsoluteFill>
	);
};

const fmt = (n: number) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const CounterV: React.FC<P> = ({f, p}) => {
	const v = f < p.at ? p.from ?? 0 : countValue(f - p.at, p.dur ?? 24, p.from ?? 0, p.to);
	const pop = f >= p.at ? lerp(1.12, 1, easeOut((f - p.at) / 8)) : 1;
	return (
		<AbsoluteFill>
			<Bg c={p.bg ?? '#1E2A38'} />
			<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', flexDirection: 'column', paddingBottom: 260}}>
				{p.top && <div style={{fontFamily: CAPS, fontSize: 62, color: '#3A2A1A', marginBottom: 30, opacity: easeOut(f / 6)}}>{p.top}</div>}
				<div style={{background: '#1B222B', border: `6px solid ${INK}`, borderRadius: 24, padding: '30px 50px 10px', transform: `scale(${pop})`, boxShadow: '0 12px 0 rgba(0,0,0,0.35)'}}>
					<div style={{fontFamily: CAPS, fontSize: p.size ?? 210, color: p.color ?? PALETTE.accent, lineHeight: 1, whiteSpace: 'nowrap'}}>{(p.pre ?? '') + (p.dec ? v.toFixed(p.dec).replace('.', ',') : p.plain ? String(Math.round(v)) : fmt(v)) + (p.suf ?? '')}</div>
				</div>
				{p.label && <div style={{fontFamily: CAPS, fontSize: 64, color: '#3A2A1A', marginTop: 34}}>{p.label}</div>}
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

// newspaper headline
const PaperV: React.FC<P> = ({f, len, p}) => {
	const z = lerp(1, 1.08, f / len);
	const drop = easeOut(f / 8);
	return (
		<AbsoluteFill>
			<Bg c="#6E4726" />
			<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', paddingBottom: 220}}>
				<div style={{width: 820, background: '#F4ECD8', border: `6px solid ${INK}`, padding: '36px 44px', transform: `rotate(-3deg) scale(${z}) translateY(${(1 - drop) * -500}px)`, boxShadow: '0 16px 0 rgba(0,0,0,0.35)'}}>
					<div style={{fontFamily: CAPS, fontSize: 44, color: '#3A2A20', borderBottom: `4px solid ${INK}`, paddingBottom: 10, letterSpacing: 4, textAlign: 'center'}}>{p.mast ?? 'IL QUOTIDIANO'}</div>
					<div style={{fontFamily: CAPS, fontSize: 104, lineHeight: 1.0, color: INK, margin: '26px 0 22px', textAlign: 'center'}}>{p.head}</div>
					{[0, 1, 2, 3, 4].map((i) => (
						<div key={i} style={{height: 16, background: '#8A7A6A', margin: '18px 0', width: `${[100, 92, 97, 85, 60][i]}%`, opacity: 0.7}} />
					))}
				</div>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

// phone with a social post typed on
const PostV: React.FC<P> = ({f, len, p}) => {
	const text: string = p.text;
	const n = Math.floor(clamp((f - 8) / Math.max(10, (p.typeEnd ?? len - 10) - 8)) * text.length);
	const rise = easeOut(f / 10);
	return (
		<AbsoluteFill>
			<Bg c="#1F3A6E" />
			<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', paddingBottom: 300}}>
				<div style={{width: 760, height: 1100, background: '#151A22', border: `8px solid ${INK}`, borderRadius: 70, padding: 34, transform: `translateY(${(1 - rise) * 700}px) rotate(-2deg)`, boxShadow: '0 20px 0 rgba(0,0,0,0.35)'}}>
					<div style={{background: '#F4F1EA', borderRadius: 40, height: '100%', padding: '60px 46px', boxSizing: 'border-box'}}>
						<div style={{display: 'flex', alignItems: 'center', marginBottom: 40}}>
							<div style={{width: 110, height: 110, borderRadius: 55, background: '#C33631', border: `5px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: CAPS, fontSize: 46, color: '#fff'}}>USA</div>
							<div style={{marginLeft: 28}}>
								<div style={{fontFamily: CAPS, fontSize: 52, color: INK}}>{p.who}</div>
								<div style={{fontFamily: HAND, fontWeight: 700, fontSize: 40, color: '#6A6A6A'}}>{p.sub}</div>
							</div>
						</div>
						<div style={{fontFamily: HAND, fontWeight: 700, fontSize: 70, lineHeight: 1.18, color: INK}}>{text.slice(0, n)}</div>
						{p.note && <div style={{fontFamily: HAND, fontSize: 36, color: '#8A8A8A', marginTop: 30}}>{p.note}</div>}
					</div>
				</div>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

// ---------- registry ----------
const wrapScene = (C: React.FC<any>): React.FC<P> => (props) => (
	<Vert>
		<C {...props} />
	</Vert>
);
export const VTPL: Record<string, React.FC<P>> = {
	scene: wrapScene(TEMPLATES2.scene),
	stage: wrapScene(TEMPLATES2.stage),
	stageJacket: wrapScene(TEMPLATES2.stageJacket),
	vskit: VSkit,
	capitol: Capitol,
	chip: ChipV,
	china: ChinaV,
	card: CardV,
	counter: CounterV,
	paper: PaperV,
	post: PostV,
};
export const FULLSCREEN_TEXT = new Set(['card']);

// ---------- overlays (native 1080x1920) ----------
export const StampV: React.FC<{f: number; text: string}> = ({f, text}) => {
	if (f < 0) return null;
	const drop = easeOut(f / 7);
	const ang = 14 * Math.exp(-f / 18) * Math.cos(f / 3.2);
	return (
		<svg width={VW} height={VH} style={{position: 'absolute', inset: 0}}>
			<g transform={`translate(250,0) rotate(${ang}) translate(0,${(drop - 1) * 300})`}>
				<path d="M 0 0 L 0 210" stroke="#222" strokeWidth={4} />
				<g transform="translate(0,210)">
					<rect x={-160} y={0} width={320} height={110} rx={12} fill="#F2C744" stroke="#111" strokeWidth={5} />
					<circle cx={0} cy={18} r={8} fill="#fff" stroke="#111" strokeWidth={3} />
					<text x={0} y={88} textAnchor="middle" fontFamily={CAPS} fontSize={54} fill="#111">
						{text}
					</text>
				</g>
			</g>
		</svg>
	);
};

export const SlamV: React.FC<{f: number; at: number; text: string; y?: number; color?: string; size?: number}> = ({f, at, text, y = 520, color = PALETTE.red, size = 96}) => {
	const st = f - at;
	if (st < 0) return null;
	const w = Math.min(1000, text.length * size * 0.6 + 70);
	const fs = Math.min(size, (1000 - 70) / (text.length * 0.6));
	return (
		<svg width={VW} height={VH} style={{position: 'absolute', inset: 0}}>
			<g transform={`translate(540,${y}) rotate(-5) scale(${st < 6 ? lerp(1.7, 1, easeOut(st / 6)) : 1})`}>
				<rect x={-w / 2} y={-fs * 0.75} width={w} height={fs * 1.35} rx={14} fill="rgba(244,241,234,0.92)" stroke={color} strokeWidth={12} />
				<text x={0} y={fs * 0.33} textAnchor="middle" fontFamily={CAPS} fontSize={fs} fill={color}>
					{text}
				</text>
			</g>
		</svg>
	);
};

export const TagV: React.FC<{f: number; text: string; sub?: string}> = ({f, text, sub}) => {
	if (f < 0) return null;
	const n = Math.floor(clamp(f / 12) * text.length);
	return (
		<div style={{position: 'absolute', top: 330, left: 60, display: 'flex', alignItems: 'stretch', filter: 'drop-shadow(0 6px 0 rgba(0,0,0,0.35))'}}>
			<div style={{width: 14, background: PALETTE.accent}} />
			<div style={{background: '#1B222B', padding: '10px 26px 6px'}}>
				<div style={{color: '#F4F1EA', fontFamily: CAPS, fontSize: 54, whiteSpace: 'nowrap'}}>{text.slice(0, n)}</div>
				{sub && <div style={{color: PALETTE.accent, fontFamily: CAPS, fontSize: 34, whiteSpace: 'nowrap', opacity: clamp((f - 10) / 6)}}>{sub}</div>}
			</div>
		</div>
	);
};

export const TitleV: React.FC<{f: number; lines: {t: string; accent?: boolean}[]; hold: number}> = ({f, lines, hold}) => {
	if (f > hold + 8) return null;
	const out = f > hold ? 1 - (f - hold) / 8 : 1;
	return (
		<AbsoluteFill style={{alignItems: 'center', paddingTop: 250, flexDirection: 'column', opacity: out, background: 'linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 45%)'}}>
			{lines.map((l, i) => {
				const t = easeOut(prog(f, i * 7, i * 7 + 6));
				return (
					<div key={i} style={{fontFamily: CAPS, fontSize: l.accent ? 128 : 84, lineHeight: 1.08, color: l.accent ? PALETTE.accent : '#F4EBD4', opacity: t > 0 ? 1 : 0, transform: `translateY(${(1 - t) * -40}px)`, textShadow: '0 7px 0 rgba(0,0,0,0.6)', textAlign: 'center', width: 980}}>
						{l.t}
					</div>
				);
			})}
		</AbsoluteFill>
	);
};

// ---------- word-synced captions ----------
type W = {w: string; s: number; e: number};
const CH: {words: W[]; from: number; to: number}[] = (() => {
	const all: W[] = LINES.flatMap((l) => l.words);
	const chunks: W[][] = [];
	let cur: W[] = [];
	all.forEach((w, i) => {
		cur.push(w);
		const nx = all[i + 1];
		const chars = cur.map((x) => x.w).join(' ').length;
		const punct = /[.,?!:;]$/.test(w.w);
		const gap = nx ? nx.s - w.e : 9;
		if (punct || gap > 0.3 || cur.length >= 3 || chars > 15) {
			chunks.push(cur);
			cur = [];
		}
	});
	if (cur.length) chunks.push(cur);
	return chunks.map((c, i) => {
		const from = Math.round(c[0].s * 30) - 2;
		const nxt = chunks[i + 1];
		const to = Math.min(Math.round(c[c.length - 1].e * 30) + 12, nxt ? Math.round(nxt[0].s * 30) - 2 : 1e9);
		return {words: c, from, to};
	});
})();

const clean = (w: string) => w.replace(/[.,?!:;]+$/, '').toUpperCase();
export const Captions: React.FC<{abs: number; hide: boolean}> = ({abs, hide}) => {
	if (hide) return null;
	const c = CH.find((x) => abs >= x.from && abs < x.to);
	if (!c) return null;
	const t = abs - c.from;
	const sc = lerp(0.86, 1, easeOut(t / 4));
	return (
		<AbsoluteFill style={{alignItems: 'center', justifyContent: 'flex-start', paddingTop: 1180, pointerEvents: 'none'}}>
			<div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', width: 900, gap: '0 26px', transform: `scale(${sc})`}}>
				{c.words.map((w, i) => {
					const on = abs >= Math.round(w.s * 30) - 1;
					let last = 0;
					c.words.forEach((x, j) => {
						if (abs >= Math.round(x.s * 30) - 1) last = j;
					});
					return (
						<span key={i} style={{fontFamily: CAPS, fontSize: 104, lineHeight: 1.1, opacity: on ? 1 : 0, color: i === last ? PALETTE.accent : '#FFFFFF', WebkitTextStroke: '14px #000', paintOrder: 'stroke fill', textShadow: '0 8px 0 rgba(0,0,0,0.5)'}}>
							{clean(w.w)}
						</span>
					);
				})}
			</div>
		</AbsoluteFill>
	);
};
