import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Cam, camAt, Layer, Scene} from '../camera/Camera';
import {Character} from '../rig/Character';
import {INK, PALETTE} from '../rig/outfits';
import {CAPS, HAND} from '../ui/Fonts';
import {clamp, easeOut, isBlinking, lerp} from '../lib';
import {LightDisc, OUTLINE as O, Patterned, Plant} from '../sets/prims';
import {FLOOR} from '../sets/Sets';
import {CAST, SETS, TEMPLATES2} from '../scenes/Tpl2';
import {Wrap} from '../scenes/Tpl';

type TP = {f: number; len: number; abs: number; p: any};

// =====================================================================
// 1) material / depth pass on every set: wall shading, ambient occlusion, floor gradient
// =====================================================================
const OUTDOOR = new Set(['collecchio', 'track', 'stadium', 'beach', 'village', 'paris', 'parisNight']);
for (const k of Object.keys(SETS)) {
	const S = SETS[k];
	const Orig = S.C;
	const outdoor = OUTDOOR.has(k);
	SETS[k] = {
		...S,
		C: ({f, st}) => (
			<>
				<Orig f={f} st={st} />
				<Layer p={0.97}>
					<defs>
						<linearGradient id={`wall-${k}`} x1="0" y1="0" x2="0" y2="1">
							<stop offset="0" stopColor="#000" stopOpacity={outdoor ? 0 : 0.1} />
							<stop offset="0.55" stopColor="#000" stopOpacity="0" />
							<stop offset="1" stopColor="#000" stopOpacity={outdoor ? 0.05 : 0.16} />
						</linearGradient>
						<linearGradient id={`ao-${k}`} x1="0" y1="0" x2="0" y2="1">
							<stop offset="0" stopColor="#000" stopOpacity="0" />
							<stop offset="1" stopColor="#000" stopOpacity="0.28" />
						</linearGradient>
					</defs>
					<rect x={-1200} y={-600} width={4400} height={FLOOR + 600} fill={`url(#wall-${k})`} />
					<rect x={-1200} y={FLOOR - 36} width={4400} height={36} fill={`url(#ao-${k})`} />
				</Layer>
				<Layer p={1}>
					<defs>
						<linearGradient id={`floor-${k}`} x1="0" y1="0" x2="0" y2="1">
							<stop offset="0" stopColor="#000" stopOpacity="0.18" />
							<stop offset="0.35" stopColor="#000" stopOpacity="0" />
							<stop offset="1" stopColor="#000" stopOpacity="0.12" />
						</linearGradient>
					</defs>
					<rect x={-1200} y={FLOOR} width={4400} height={800} fill={`url(#floor-${k})`} />
				</Layer>
			</>
		),
	};
}

// =====================================================================
// 2) screen-space lighting helpers used by the Host
// =====================================================================
export const NightGrade: React.FC<{lights?: [number, number, number][]; o?: number}> = ({lights = [], o = 0.68}) => (
	<>
		<AbsoluteFill style={{background: '#1A2448', opacity: o, mixBlendMode: 'multiply'}} />
		{lights.map(([x, y, r], i) => (
			<AbsoluteFill key={i} style={{background: `radial-gradient(circle at ${x}px ${y}px, rgba(255,214,140,0.7) 0px, rgba(255,214,140,0.22) ${r * 0.55}px, rgba(255,220,150,0) ${r}px)`, mixBlendMode: 'screen'}} />
		))}
	</>
);
export const Rays: React.FC<{x?: number; f: number}> = ({x = 300, f}) => (
	<AbsoluteFill style={{pointerEvents: 'none', mixBlendMode: 'screen'}}>
		<svg width={1920} height={1080}>
			<defs>
				<linearGradient id="ray" x1="0" y1="0" x2="1" y2="1">
					<stop offset="0" stopColor="#FFF4D8" stopOpacity="0.38" />
					<stop offset="1" stopColor="#FFF4D8" stopOpacity="0" />
				</linearGradient>
			</defs>
			{[0, 1, 2].map((k) => (
				<path key={k} d={`M ${x + k * 150} -20 L ${x + 90 + k * 150} -20 L ${x + 760 + k * 150} 1100 L ${x + 520 + k * 150} 1100 Z`} fill="url(#ray)" opacity={0.75 + 0.25 * Math.sin(f / 40 + k)} />
			))}
		</svg>
	</AbsoluteFill>
);
// foreground silhouettes (backs of heads) for depth
export const Silhouettes: React.FC<{items: [number, number][]}> = ({items}) => (
	<svg width={1920} height={1080} style={{position: 'absolute', inset: 0, filter: 'blur(2.5px)'}}>
		{items.map(([x, s], i) => (
			<g key={i} transform={`translate(${x},1080) scale(${s})`}>
				<path d="M -160 0 Q -150 -170 0 -180 Q 150 -170 160 0 Z" fill="#1E1812" />
				<circle cx={0} cy={-250} r={95} fill="#1E1812" />
			</g>
		))}
	</svg>
);

// =====================================================================
// 3) magnifying-glass lens: a hand moves a lens over scene A; inside the circle, scene B
// =====================================================================
const Lens: React.FC<TP> = ({f, len, abs, p}) => {
	const A = TEMPLATES2[p.base.tpl];
	const B = TEMPLATES2[p.inner.tpl];
	const t = easeOut(clamp(f / 24));
	const cx = lerp(p.from?.[0] ?? 1500, p.at?.[0] ?? 960, t);
	const cy = lerp(p.from?.[1] ?? 900, p.at?.[1] ?? 480, t);
	const r = p.r ?? 300;
	return (
		<AbsoluteFill>
			<A f={f} len={len} abs={abs} p={p.base.p} />
			<AbsoluteFill style={{clipPath: `circle(${r}px at ${cx}px ${cy}px)`, WebkitClipPath: `circle(${r}px at ${cx}px ${cy}px)`}}>
				<AbsoluteFill style={{transform: `translate(${cx - 960}px, ${cy - 480}px)`}}>
					<B f={f} len={len} abs={abs} p={p.inner.p} />
				</AbsoluteFill>
			</AbsoluteFill>
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
				<circle cx={cx} cy={cy} r={r + 10} fill="none" stroke="#C9A94A" strokeWidth={26} />
				<circle cx={cx} cy={cy} r={r + 10} fill="none" stroke={INK} strokeWidth={4} />
				<path d={`M ${cx - r * 0.55} ${cy - r * 0.6} A ${r * 0.85} ${r * 0.85} 0 0 1 ${cx + r * 0.2} ${cy - r * 0.82}`} stroke="#fff" strokeWidth={10} fill="none" opacity={0.6} />
				<g transform={`translate(${cx + r * 0.72},${cy + r * 0.72}) rotate(45)`}>
					<rect x={-26} y={0} width={52} height={240} rx={20} fill="#6E4726" {...O} />
					<rect x={-34} y={-10} width={68} height={40} rx={8} fill="#C9A94A" {...O} />
				</g>
			</svg>
		</AbsoluteFill>
	);
};

// =====================================================================
// 4) narrator anchor: the subject in an armchair seen through a window
// =====================================================================
const Anchor: React.FC<TP> = ({f, len, abs, p}) => {
	const z = lerp(1, 1.06, f / len);
	const night = p.night;
	return (
		<AbsoluteFill style={{background: night ? '#1E2A4A' : '#9FC8E8', overflow: 'hidden'}}>
			<svg width={1920} height={1080} style={{transform: `scale(${z})`, transformOrigin: '50% 45%'}}>
				<Patterned x={0} y={0} w={1920} h={1080} fill={night ? '#3A3048' : '#E8DCC0'} pattern="planks" cell={60} />
				{/* window opening */}
				<rect x={460} y={140} width={1000} height={760} fill={night ? '#5A4A3A' : '#F2DFA8'} {...O} strokeWidth={8} />
				<rect x={480} y={160} width={960} height={720} fill={night ? '#6E5A44' : '#FFF0C8'} />
				<LightDisc cx={1260} cy={330} r={420} color="#FFE2A0" o={night ? 0.7 : 0.4} />
				{/* lamp + frames inside */}
				<g transform="translate(1300,560)">
					<path d="M -6 0 L -6 300 M 6 0 L 6 300" stroke={INK} strokeWidth={4} />
					<path d="M -90 0 L 90 0 L 60 -110 L -60 -110 Z" fill="#F2C744" {...O} />
				</g>
				<rect x={560} y={220} width={150} height={120} fill="#C9A94A" {...O} />
				<rect x={575} y={235} width={120} height={90} fill="#7A9A6A" />
				{/* armchair */}
				<path d="M 760 880 L 760 470 Q 960 400 1160 470 L 1160 880 Z" fill="#7A2E3A" {...O} strokeWidth={6} />
				<g transform="translate(960,0)">
					<Character outfit={CAST[p.who ?? 'TZ']} x={0} y={905} scale={1.35} expression={p.e ?? 'smug'} blink={isBlinking(abs, 4)} shadow={0} pose={p.pose ?? 'idle'} />
				</g>
				<rect x={700} y={760} width={90} height={160} rx={30} fill="#8A3A46" {...O} />
				<rect x={1130} y={760} width={90} height={160} rx={30} fill="#8A3A46" {...O} />
				{/* sill + flowers + cat */}
				<rect x={420} y={880} width={1080} height={60} fill="#E8E2D4" {...O} strokeWidth={6} />
				<Plant x={560} y={880} s={0.6} />
				<g transform="translate(1340,880)">
					<ellipse cx={0} cy={-30} rx={70} ry={34} fill="#E8902A" {...O} />
					<circle cx={58} cy={-62} r={30} fill="#E8902A" {...O} />
					<path d="M 44 -86 L 50 -104 L 62 -88 M 66 -88 L 78 -102 L 80 -84" fill="#E8902A" stroke={INK} strokeWidth={3} />
					<path d="M 48 -62 q 4 4 8 0 M 64 -62 q 4 4 8 0" stroke={INK} strokeWidth={3} fill="none" />
					<path d={`M -68 -30 q -40 ${-20 + Math.sin(f / 12) * 14} -30 -60`} stroke="#E8902A" strokeWidth={14} fill="none" strokeLinecap="round" />
				</g>
				{/* shutters */}
				<rect x={330} y={140} width={130} height={760} fill="#2E6B4A" {...O} strokeWidth={6} />
				<rect x={1460} y={140} width={130} height={760} fill="#2E6B4A" {...O} strokeWidth={6} />
				{[0, 1, 2, 3, 4, 5].map((k) => (
					<g key={k}>
						<line x1={345} y1={180 + k * 120} x2={445} y2={180 + k * 120} stroke={INK} strokeWidth={3} />
						<line x1={1475} y1={180 + k * 120} x2={1575} y2={180 + k * 120} stroke={INK} strokeWidth={3} />
					</g>
				))}
			</svg>
			{night && <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 45%, rgba(0,0,20,0.45) 100%)'}} />}
		</AbsoluteFill>
	);
};

// =====================================================================
// 5) photo album page with polaroids (mini scenes) and handwritten captions
// =====================================================================
const MiniScene: React.FC<{kind: string}> = ({kind}) => {
	switch (kind) {
		case 'village':
			return (
				<g>
					<rect width={300} height={220} fill="#BFD8E8" />
					<path d="M 0 140 L 80 60 L 160 140 L 230 80 L 300 140 L 300 220 L 0 220 Z" fill="#B8B4A8" />
					<rect y={160} width={300} height={60} fill="#6E9A4A" />
					{[40, 120, 200].map((x) => (
						<g key={x}>
							<rect x={x} y={130} width={50} height={40} fill="#E8B880" stroke={INK} strokeWidth={2} />
							<path d={`M ${x - 6} 130 L ${x + 25} 108 L ${x + 56} 130 Z`} fill="#C35A3A" stroke={INK} strokeWidth={2} />
						</g>
					))}
				</g>
			);
		case 'shop':
			return (
				<g>
					<rect width={300} height={220} fill="#E8D8B8" />
					{[30, 90, 150, 210, 270].map((x) => <path key={x} d={`M ${x - 18} 20 q 18 60 0 70 q -18 -10 0 -70 Z`} fill="#B5543A" stroke={INK} strokeWidth={2} />)}
					<rect y={140} width={300} height={80} fill="#8A5A3A" />
					<text x={150} y={190} textAnchor="middle" fontFamily={CAPS} fontSize={22} fill="#F4F1EA">PROSCIUTTI</text>
				</g>
			);
		default:
			return (
				<g>
					<rect width={300} height={220} fill="#D8E0E4" />
					{[50, 120, 190, 260].map((x) => <rect key={x} x={x - 18} y={110} width={36} height={60} rx={4} fill="#F4F8FC" stroke={INK} strokeWidth={2} />)}
				</g>
			);
	}
};
const Album: React.FC<TP> = ({f, len, p}) => {
	const z = lerp(1, 1.08, f / len);
	const photos: {kind: string; cap: string; at: number; x: number; y: number; rot: number}[] = p.photos;
	return (
		<AbsoluteFill style={{background: '#5A3A22', overflow: 'hidden'}}>
			<svg width={1920} height={1080} style={{transform: `scale(${z}) rotate(-1.5deg)`, transformOrigin: '50% 50%'}}>
				<Patterned x={0} y={0} w={1920} h={1080} fill="#7A4A2A" pattern="wood" cell={90} />
				<rect x={150} y={80} width={1620} height={920} rx={12} fill="#3A2418" />
				<rect x={180} y={100} width={770} height={880} fill="#F4ECD8" {...O} />
				<rect x={970} y={100} width={770} height={880} fill="#F4ECD8" {...O} />
				<line x1={960} y1={100} x2={960} y2={980} stroke="#C9B48A" strokeWidth={10} />
				<text x={565} y={180} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={54} fill="#5A3A22">{p.title ?? 'Collecchio'}</text>
				{photos.map((ph, i) => {
					const t = easeOut(clamp((f - ph.at) / 9));
					if (t <= 0) return null;
					return (
						<g key={i} transform={`translate(${ph.x},${ph.y}) rotate(${ph.rot}) scale(${lerp(1.3, 1, t)})`} opacity={t}>
							<rect x={-170 + 10} y={-150 + 12} width={340} height={330} fill="rgba(0,0,0,0.22)" />
							<rect x={-170} y={-150} width={340} height={330} fill="#FFFFFF" stroke="#C8C0B0" strokeWidth={2} />
							<g transform="translate(-150,-130)">
								<g style={{filter: 'sepia(0.55)'}}>
									<MiniScene kind={ph.kind} />
								</g>
							</g>
							<text x={0} y={150} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={36} fill="#3A2A1A">{ph.cap}</text>
							<path d="M -60 -160 L 60 -160 L 50 -132 L -50 -132 Z" fill="rgba(240,230,190,0.75)" />
						</g>
					);
				})}
			</svg>
		</AbsoluteFill>
	);
};

// =====================================================================
// 6) triptych: three panels, one character each, labels pop in
// =====================================================================
const Triptych: React.FC<TP> = ({f, abs, p}) => {
	const panels: {who: string; label: string; e?: string; at: number; bg: string}[] = p.panels;
	return (
		<AbsoluteFill style={{background: '#F4F1EA', display: 'flex', flexDirection: 'row', gap: 14, padding: 14, boxSizing: 'border-box'}}>
			{panels.map((pn, i) => {
				const t = easeOut(clamp((f - pn.at) / 8));
				return (
					<div key={i} style={{flex: 1, position: 'relative', background: pn.bg, border: `5px solid ${INK}`, overflow: 'hidden', opacity: t, transform: `translateY(${(1 - t) * 60}px)`}}>
						<svg width={620} height={1052} viewBox="0 0 620 1052" style={{position: 'absolute', inset: 0}}>
							<rect x={0} y={760} width={620} height={292} fill="rgba(0,0,0,0.12)" />
							<Character outfit={CAST[pn.who]} x={310} y={900} scale={1.5} expression={(pn.e as any) ?? 'happy'} pose={i === 1 ? 'holding' : 'idle'} blink={isBlinking(abs, i * 5 + 2)} />
						</svg>
						<div style={{position: 'absolute', top: 110, width: '100%', textAlign: 'center', fontFamily: CAPS, fontSize: 56, color: INK}}>{pn.label}</div>
						{p.check && f > pn.at + 14 && <div style={{position: 'absolute', top: 190, width: '100%', textAlign: 'center', fontFamily: CAPS, fontSize: 80, color: '#2E7D32'}}>✓</div>}
					</div>
				);
			})}
		</AbsoluteFill>
	);
};

// =====================================================================
// 7) chalkboard lesson
// =====================================================================
const Chalk: React.FC<TP> = ({f, len, abs, p}) => {
	const z = lerp(1, 1.05, f / len);
	const steps: {t: string; at: number}[] = p.steps;
	return (
		<AbsoluteFill style={{background: '#C9B48A', overflow: 'hidden'}}>
			<svg width={1920} height={1080} style={{transform: `scale(${z})`, transformOrigin: '50% 45%'}}>
				<Patterned x={0} y={0} w={1920} h={1080} fill="#D8C49A" pattern="panels" cell={90} />
				<rect x={220} y={90} width={1480} height={760} fill="#6E4726" {...O} strokeWidth={8} />
				<rect x={250} y={120} width={1420} height={700} fill="#2E4A3A" />
				<text x={960} y={210} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={70} fill="#F4F1EA">{p.title}</text>
				<line x1={600} y1={235} x2={1320} y2={235} stroke="#F4F1EA" strokeWidth={4} opacity={0.8} />
				{steps.map((s, i) => {
					const n = Math.floor(clamp((f - s.at) / 14) * s.t.length);
					return (
						<text key={i} x={330} y={340 + i * 140} fontFamily={HAND} fontWeight={700} fontSize={64} fill={i === steps.length - 1 ? '#F2C744' : '#F4F1EA'}>
							{s.t.slice(0, n)}
						</text>
					);
				})}
				<rect x={250} y={820} width={1420} height={26} fill="#8A5A3A" {...O} />
				<rect x={1450} y={804} width={60} height={20} fill="#F4F1EA" />
			</svg>
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
				<Character outfit={CAST[p.who ?? 'TY']} x={1640} y={1190} scale={1.25} view="3q" mirror expression="happy" pose="pointing" blink={isBlinking(abs, 9)} />
			</svg>
		</AbsoluteFill>
	);
};

// =====================================================================
// 8) proper paper map of Italy (lon/lat projected), neighbours, islands
// =====================================================================
const K = 110;
const P = (lon: number, lat: number) => [(lon - 5.2) * K + 300, (47.6 - lat) * K * 1.32 + 40];
const poly = (pts: number[][]) => pts.map(([lo, la], i) => `${i ? 'L' : 'M'} ${P(lo, la).join(' ')}`).join(' ') + ' Z';
const ITA = poly([[7.6, 43.8], [8.9, 44.4], [9.8, 44.1], [10.3, 43.5], [10.5, 42.9], [11.1, 42.4], [11.8, 42.1], [12.6, 41.45], [13.6, 41.2], [14.25, 40.83], [14.75, 40.65], [15.6, 40.07], [15.8, 39.6], [16.1, 38.9], [15.9, 38.7], [15.65, 38.1], [16.05, 37.93], [16.6, 38.4], [17.1, 39.08], [16.5, 39.75], [16.9, 40.3], [17.2, 40.45], [17.98, 40.05], [18.35, 39.8], [18.5, 40.15], [17.95, 40.65], [16.85, 41.13], [15.9, 41.63], [16.2, 41.9], [15.0, 42.0], [14.2, 42.46], [13.5, 43.6], [12.57, 44.06], [12.2, 44.4], [12.5, 44.95], [12.33, 45.44], [13.1, 45.7], [13.77, 45.65], [13.7, 46.5], [12.4, 47.0], [11.0, 46.8], [10.4, 46.6], [9.0, 46.5], [8.4, 46.45], [7.0, 45.9], [6.8, 45.1], [7.0, 44.2]]);
const SIC = poly([[12.4, 37.8], [13.3, 38.2], [15.65, 38.27], [15.1, 37.3], [15.1, 36.65], [14.3, 36.8], [12.6, 37.6]]);
const SAR = poly([[8.2, 41.0], [9.5, 41.2], [9.8, 40.5], [9.6, 39.1], [9.0, 39.0], [8.4, 39.1], [8.4, 40.6]]);
const COR = poly([[8.6, 43.0], [9.5, 42.9], [9.4, 41.4], [8.6, 41.7]]);
const NEIGH = poly([[2, 50], [20, 50], [20, 45.8], [13.77, 45.65], [13.7, 46.5], [12.4, 47.0], [11.0, 46.8], [10.4, 46.6], [9.0, 46.5], [8.4, 46.45], [7.0, 45.9], [6.8, 45.1], [7.0, 44.2], [7.6, 43.8], [6.0, 43.1], [3.0, 43.2], [2, 44]]);
const BALK = poly([[13.77, 45.65], [20, 45.8], [20, 40.0], [19.4, 41.8], [17.0, 43.0], [15.2, 44.3], [14.3, 45.2]]);
const CITY: Record<string, [number, number]> = {Collecchio: [10.2, 44.75], Milano: [9.19, 45.46], Torino: [7.68, 45.07], Venezia: [12.33, 45.44], Bologna: [11.34, 44.49], Roma: [12.5, 41.9], Napoli: [14.25, 40.85], Palermo: [13.36, 38.12]};
const LBL: Record<string, [number, number]> = {Bologna: [18, 52], Torino: [-200, -14], Milano: [-60, -24], Venezia: [18, -14], Palermo: [-230, 10]};
const MapItaly2: React.FC<TP> = ({f, len, p}) => {
	const [ccx, ccy] = P(...CITY.Collecchio);
	const c0: Cam = p.wide ? {x: 1130, y: 960, zoom: 0.58} : {x: ccx + 60, y: ccy + 60, zoom: 1.45};
	const c1: Cam = p.wide ? {x: 1130, y: 950, zoom: 0.62} : {x: ccx + 60, y: ccy + 50, zoom: 1.6};
	const c = camAt(f, len, c0, c1, {kind: 'creep'});
	const pin = easeOut(clamp((f - (p.pinAt ?? 6)) / 8));
	const routes: string[] = p.routes ?? [];
	return (
		<Wrap g="none">
			<Scene cam={c} bg="#9CC8E0">
				<Layer>
					<rect x={-2000} y={-1500} width={6000} height={5000} fill="#9CC8E0" />
					{Array.from({length: 40}).map((_, i) => <path key={i} d={`M ${(i * 233) % 2400 - 200} ${(i * 157) % 1900} q 20 -10 40 0 t 40 0`} stroke="#B8DCEC" strokeWidth={4} fill="none" />)}
					<path d={NEIGH} fill="#D8D4C0" stroke="#8A8470" strokeWidth={4} />
					<path d={BALK} fill="#D8D4C0" stroke="#8A8470" strokeWidth={4} />
					<path d={COR} fill="#D8D4C0" stroke="#8A8470" strokeWidth={4} />
					{[ITA, SIC, SAR].map((d, i) => (
						<g key={i}>
							<path d={d} fill="rgba(0,0,0,0.15)" transform="translate(8,10)" />
							<path d={d} fill="#F2E3B8" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
						</g>
					))}
					<text x={P(8.5, 47.2)[0]} y={P(8.5, 47.2)[1]} fontFamily={HAND} fontWeight={700} fontSize={44} fill="#6A6450">Svizzera</text>
					<text x={P(5.6, 45.6)[0]} y={P(5.6, 45.6)[1]} fontFamily={HAND} fontWeight={700} fontSize={44} fill="#6A6450">Francia</text>
					<text x={P(12.0, 47.3)[0]} y={P(12.0, 47.3)[1]} fontFamily={HAND} fontWeight={700} fontSize={44} fill="#6A6450">Austria</text>
					<text x={P(10.2, 42.0)[0]} y={P(10.2, 42.0)[1]} fontFamily={HAND} fontWeight={700} fontSize={40} fill="#5A7A8A">Mar Tirreno</text>
					<text x={P(15.0, 43.2)[0]} y={P(15.0, 43.2)[1]} fontFamily={HAND} fontWeight={700} fontSize={40} fill="#5A7A8A">Mar Adriatico</text>
					{routes.map((r, i) => {
						const [x0, y0] = P(...CITY.Collecchio);
						const [x1, y1] = P(...CITY[r]);
						const t = clamp((f - (p.routeAt ?? 10) - i * 8) / 30);
						const tx = lerp(x0, x1, t);
						const ty = lerp(y0, y1, t);
						return (
							<g key={r}>
								<path d={`M ${x0} ${y0} L ${tx} ${ty}`} stroke={PALETTE.red} strokeWidth={7} strokeDasharray="18 12" />
								{t > 0 && t < 1 && (
									<g transform={`translate(${tx},${ty}) scale(0.9)`}>
										<rect x={-40} y={-30} width={60} height={40} fill="#F4F8FC" stroke={INK} strokeWidth={4} />
										<rect x={20} y={-20} width={26} height={30} fill="#2C5AA8" stroke={INK} strokeWidth={4} />
										<circle cx={-24} cy={14} r={9} fill={INK} />
										<circle cx={30} cy={14} r={9} fill={INK} />
									</g>
								)}
								{t >= 1 && (
									<g>
										<circle cx={x1} cy={y1} r={12} fill={INK} />
										<text x={x1 + (LBL[r]?.[0] ?? 18)} y={y1 + (LBL[r]?.[1] ?? -14)} fontFamily={CAPS} fontSize={p.wide ? 56 : 40} fill={INK}>{r.toUpperCase()}</text>
									</g>
								)}
							</g>
						);
					})}
					<g transform={`translate(${ccx},${ccy}) scale(${pin * (p.wide ? 1.6 : 1)})`}>
						<path d="M 0 0 C -24 -30 -24 -60 0 -64 C 24 -60 24 -30 0 0 Z" fill={PALETTE.red} stroke={INK} strokeWidth={4} />
						<circle cx={0} cy={-42} r={9} fill="#fff" />
					</g>
					<text x={ccx + 26} y={ccy + 8} fontFamily={CAPS} fontSize={p.wide ? 36 : 30} fill={INK} opacity={pin * (p.wide ? 0 : 1)}>COLLECCHIO</text>
					{!p.wide && <text x={ccx + 26} y={ccy + 36} fontFamily={HAND} fontWeight={700} fontSize={24} fill="#5A4A3A" opacity={pin}>vicino a Parma</text>}
				</Layer>
			</Scene>
		</Wrap>
	);
};

Object.assign(TEMPLATES2, {lens: Lens, anchor: Anchor, album: Album, triptych: Triptych, chalk: Chalk, mapItaly: MapItaly2});
