// Euro digitale (Dec 2026): sets, cast, inserts and 3D coin title for "L'euro che non puoi toccare".
import React, {useMemo} from 'react';
import {Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {Cam, camAt, Layer, Scene} from '../camera/Camera';
import {Character} from '../rig/Character';
import {INK, Outfit, PALETTE} from '../rig/outfits';
import {clamp, easeInOut, easeOut, isBlinking, lerp} from '../lib';
import {FLOOR} from '../sets/Sets';
import {LightDisc, OUTLINE as O, Patterned, Plant, Sign, WallClock, Window} from '../sets/prims';
import {CAPS, HAND} from '../ui/Fonts';
import {countValue} from '../ui/Cards';
import {ActorFromSpec, CAST, SETS, TEMPLATES2} from '../scenes/Tpl2';
import {Wrap} from '../scenes/Tpl';
import {StocksBack} from '../sets/Sets4';
import {ParisBack} from '../sets/Sets3';

type TP = {f: number; len: number; abs: number; p: any};
const FEET = FLOOR + 70;
const fmt = (n: number) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const EU = '#1F3A8A';
const GOLD = '#F2C744';

// =====================================================================
// cast
// =====================================================================
const BARISTA: Outfit = {name: 'Marco, barista', skin: '#E4BC94', skinShade: '#C1946C', hair: 'short', hairColor: '#2A1E16', hairHighlight: '#4A3A30', facial: 'mustache', facialColor: '#2A1E16', body: '#F4F1EA', bodyShade: '#D8D2C4', hem: '#1A1A1A', inner: '#F4F1EA', collar: 'shirt', accessory: 'apron', legs: '#2A2622', shoes: '#111'};
const ANNA: Outfit = {name: 'Anna, 78', skin: '#EBC9A6', skinShade: '#C9A07E', hair: 'bun', hairColor: '#C8C8C8', hairHighlight: '#EDEDED', glasses: 'round', body: '#7A4A8A', bodyShade: '#5A346A', hem: '#4A2A5A', inner: '#F4F1EA', collar: 'crew', knit: true, buttons: true, legs: '#4A3A4A', shoes: '#3A2A20'};
const GIULIA: Outfit = {name: 'Giulia, 22', skin: '#E8C29E', skinShade: '#C79E78', hair: 'long', hairColor: '#5A3A22', hairHighlight: '#8A5A3A', body: '#E8B23A', bodyShade: '#C08A20', hem: '#8A6010', inner: '#F4F1EA', collar: 'zip', legs: '#2C3E6E', shoes: '#F4F1EA'};
const CIPOLLONE: Outfit = {name: 'Piero Cipollone', skin: '#EBC4A0', skinShade: '#C99E79', hair: 'short', hairColor: '#9A9A9A', hairHighlight: '#CFCFCF', glasses: 'square', body: '#22304A', bodyShade: '#161F33', hem: '#0E1424', inner: '#F4F1EA', collar: 'lapel', tie: '#8A2A2A', buttons: true, legs: '#1A2236', shoes: '#111'};
const LAGARDE: Outfit = {name: 'Christine Lagarde', skin: '#F0CDAD', skinShade: '#D0A888', hair: 'short', hairColor: '#F2F2F2', hairHighlight: '#FFFFFF', body: '#2A2A3A', bodyShade: '#1A1A28', hem: '#101018', inner: '#E8D8C8', collar: 'lapel', buttons: true, legs: '#2A2A3A', shoes: '#111'};
Object.assign(CAST, {BA: BARISTA, AN: ANNA, GI: GIULIA, CI: CIPOLLONE, LG: LAGARDE});

// =====================================================================
// sets
// =====================================================================
// espresso cup (also used in inserts)
export const Cup: React.FC<{x: number; y: number; s?: number; steam?: number; f?: number}> = ({x, y, s = 1, steam = 1, f = 0}) => (
	<g transform={`translate(${x},${y}) scale(${s})`}>
		{steam > 0 &&
			[-18, 0, 18].map((dx, i) => (
				<path key={i} d={`M ${dx} -70 q 12 -20 0 -40 q -12 -20 0 -40`} stroke="#FFFFFF" strokeWidth={6} fill="none" opacity={(0.35 + 0.25 * Math.sin(f / 8 + i)) * steam} strokeLinecap="round" transform={`translate(${Math.sin(f / 10 + i) * 4},${-((f * 0.6 + i * 12) % 20)})`} />
			))}
		<ellipse cx={0} cy={6} rx={78} ry={16} fill="#F4F1EA" {...O} />
		<path d="M -46 -62 L 46 -62 L 38 0 Q 0 12 -38 0 Z" fill="#F7F4EC" {...O} />
		<path d="M 44 -48 Q 74 -44 66 -22 Q 60 -8 40 -12" stroke={INK} strokeWidth={6} fill="none" />
		<ellipse cx={0} cy={-62} rx={46} ry={10} fill="#5A3418" {...O} strokeWidth={4} />
		<ellipse cx={-8} cy={-64} rx={20} ry={4} fill="#A8743A" />
	</g>
);
const EspressoMachine: React.FC<{x: number; y: number; f: number}> = ({x, y, f}) => (
	<g transform={`translate(${x},${y})`}>
		<rect x={-200} y={-230} width={400} height={230} rx={18} fill="#C9CED6" {...O} strokeWidth={6} />
		<rect x={-200} y={-230} width={400} height={50} rx={14} fill="#8A2A2A" {...O} strokeWidth={5} />
		<text x={0} y={-196} textAnchor="middle" fontFamily={CAPS} fontSize={30} fill="#F4F1EA">ESPRESSO</text>
		<path d="M -170 -170 L -170 -20" stroke="#FFFFFF" strokeWidth={8} opacity={0.6} />
		{[-110, 0, 110].map((gx) => (
			<g key={gx}>
				<rect x={gx - 26} y={-130} width={52} height={36} rx={6} fill="#6E7680" {...O} strokeWidth={4} />
				<rect x={gx - 8} y={-96} width={16} height={22} fill="#333" />
			</g>
		))}
		{[-150, 150].map((gx, i) => (
			<circle key={gx} cx={gx} cy={-150} r={14} fill="#E8EEF2" {...O} strokeWidth={3} />
		))}
		<path d={`M 170 -150 l 40 ${10 + Math.sin(f / 12) * 2} `} stroke={INK} strokeWidth={6} strokeLinecap="round" />
		{[-120, -60, 0, 60, 120].map((cx) => (
			<g key={cx} transform={`translate(${cx},-238) scale(0.32)`}>
				<path d="M -46 -62 L 46 -62 L 38 0 Q 0 12 -38 0 Z" fill="#F7F4EC" stroke={INK} strokeWidth={8} />
			</g>
		))}
	</g>
);
// card terminal
export const Pos: React.FC<{x: number; y: number; s?: number; screen?: string; ok?: number}> = ({x, y, s = 1, screen = '€ 1,20', ok = 0}) => (
	<g transform={`translate(${x},${y}) scale(${s})`}>
		<rect x={-60} y={-150} width={120} height={150} rx={14} fill="#2A2E36" {...O} strokeWidth={5} />
		<rect x={-46} y={-136} width={92} height={50} rx={4} fill={ok > 0.5 ? '#8FD23F' : '#9FD3F0'} />
		<text x={0} y={-102} textAnchor="middle" fontFamily={CAPS} fontSize={22} fill="#1A1A1A">{ok > 0.5 ? 'OK ✓' : screen}</text>
		{[0, 1, 2].map((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={-40 + c * 28} y={-74 + r * 22} width={22} height={16} rx={3} fill="#5A606A" />))}
	</g>
);
const BarBack: React.FC<{f: number; st?: any}> = ({f, st}) => (
	<>
		<Layer p={0.75}>
			<Patterned x={-800} y={-400} w={3500} h={FLOOR + 400} fill="#F2DDA8" pattern="tiles" cell={64} />
			{/* window on a Roman street */}
			<rect x={1380} y={110} width={520} height={330} fill="#E8C9A0" {...O} strokeWidth={8} />
			<rect x={1395} y={125} width={490} height={300} fill="#BFD8E8" />
			<rect x={1410} y={230} width={150} height={195} fill="#D9A06A" {...O} strokeWidth={3} />
			<rect x={1580} y={180} width={170} height={245} fill="#E8B880" {...O} strokeWidth={3} />
			<rect x={1770} y={250} width={110} height={175} fill="#C98A5A" {...O} strokeWidth={3} />
			{[1430, 1480, 1600, 1660, 1790].map((wx, i) => <rect key={wx} x={wx} y={i % 2 ? 210 : 270} width={34} height={44} fill="#5A7A9A" stroke={INK} strokeWidth={2} />)}
			<path d="M 1640 125 L 1640 425 M 1395 275 L 1885 275" stroke="#E8C9A0" strokeWidth={10} />
			<Sign x={760} y={90} text={st?.sign ?? 'BAR ROMA'} w={420} bg="#2E5A3A" fg="#F2E3B8" size={44} />
			{/* shelf with bottles */}
			<rect x={140} y={250} width={1000} height={14} fill="#6E4726" {...O} />
			{Array.from({length: 14}).map((_, i) => (
				<g key={i} transform={`translate(${180 + i * 68},250)`}>
					<rect x={-14} y={-96} width={28} height={96} rx={6} fill={['#2E6B3A', '#8A2A2A', '#C9A24A', '#3A5A8A', '#6E4726'][i % 5]} stroke={INK} strokeWidth={3} />
					<rect x={-6} y={-120} width={12} height={26} fill={['#2E6B3A', '#8A2A2A', '#C9A24A', '#3A5A8A', '#6E4726'][i % 5]} stroke={INK} strokeWidth={2.5} />
					<rect x={-12} y={-60} width={24} height={22} fill="#F4F1EA" opacity={0.9} />
				</g>
			))}
			{/* menu board */}
			<rect x={150} y={300} width={260} height={160} rx={8} fill="#2A2E2A" {...O} strokeWidth={5} />
			<text x={280} y={350} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={32} fill="#F4F1EA">Caffè  1,20</text>
			<text x={280} y={392} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={28} fill="#F4F1EA">Cappuccino  1,60</text>
			<text x={280} y={430} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={28} fill="#F4F1EA">Cornetto  1,30</text>
			<WallClock x={1180} y={150} r={44} t={f} />
			{/* counter */}
			<rect x={-800} y={470} width={3500} height={22} fill="#D9CBB0" {...O} strokeWidth={4} />
			<rect x={-800} y={492} width={3500} height={200} fill="#7A4A2A" {...O} />
			{Array.from({length: 18}).map((_, i) => <rect key={i} x={-760 + i * 200} y={512} width={170} height={160} rx={6} fill="none" stroke="#5A3418" strokeWidth={4} />)}
			<EspressoMachine x={640} y={470} f={f} />
			<Pos x={1150} y={470} screen={st?.pos ?? '€ 1,20'} ok={st?.ok ?? 0} />
			<g transform="translate(960,470) scale(0.6)">
				<Cup x={0} y={0} steam={1} f={f} />
			</g>
			<g transform="translate(1290,470)">
				<rect x={-30} y={-90} width={60} height={90} rx={10} fill="#E8D8B8" {...O} strokeWidth={4} />
				<text x={0} y={-36} textAnchor="middle" fontFamily={CAPS} fontSize={20} fill={INK}>€</text>
			</g>
		</Layer>
		<Layer p={0.85}>
			<Patterned x={-800} y={FLOOR} w={3500} h={700} fill="#C9B48A" pattern="checker" cell={90} />
		</Layer>
	</>
);
// ECB twin tower, Frankfurt (ported from the vertical engine)
const EcbBack: React.FC<{f: number; st?: any}> = ({st}) => {
	const night = st?.night;
	const glass = night ? '#2A3A5A' : '#9FC3DA';
	return (
		<>
			<Layer p={0.5}>
				<rect x={-800} y={-1200} width={3500} height={2000} fill={night ? '#141C30' : '#C9DCEA'} />
				{!night && <LightDisc cx={1500} cy={120} r={300} color="#FFF4C8" o={0.5} />}
				{/* river Main skyline */}
				{Array.from({length: 12}).map((_, i) => <rect key={i} x={-600 + i * 280} y={300 - (i % 4) * 60} width={180} height={500} fill={night ? '#1E2840' : '#B8C8D8'} stroke={INK} strokeWidth={3} />)}
			</Layer>
			<Layer p={0.65}>
				<path d={`M 760 -420 L 940 -460 L 960 ${FLOOR - 20} L 760 ${FLOOR - 20} Z`} fill={glass} {...O} strokeWidth={7} />
				<path d={`M 980 -380 L 1170 -330 L 1170 ${FLOOR - 20} L 990 ${FLOOR - 20} Z`} fill={night ? '#22324E' : '#8AB2CC'} {...O} strokeWidth={7} />
				{Array.from({length: 26}).map((_, i) => (
					<g key={i}>
						<line x1={765} y1={-400 + i * 40} x2={952} y2={-440 + i * 40 + i * 1.5} stroke="#5A7A9A" strokeWidth={3} />
						<line x1={985} y1={-360 + i * 40} x2={1168} y2={-312 + i * 40} stroke="#5A7A9A" strokeWidth={3} />
					</g>
				))}
				{night && Array.from({length: 30}).map((_, i) => <rect key={i} x={790 + ((i * 53) % 340)} y={-300 + ((i * 97) % 900)} width={22} height={14} fill={GOLD} opacity={0.8} />)}
				{/* euro sign sculpture */}
				<g transform="translate(420,520)">
					<rect x={-10} y={0} width={20} height={150} fill="#666" />
					<text x={0} y={10} textAnchor="middle" fontFamily={CAPS} fontSize={200} fill={EU} stroke={INK} strokeWidth={5}>€</text>
					{Array.from({length: 12}).map((_, i) => {
						const a = (i / 12) * Math.PI * 2;
						return <text key={i} x={Math.cos(a) * 130} y={-60 + Math.sin(a) * 130} textAnchor="middle" fontSize={34} fill={GOLD} stroke={INK} strokeWidth={1.5}>★</text>;
					})}
				</g>
				<rect x={600} y={FLOOR - 120} width={720} height={100} fill="#D8D8D8" {...O} />
				<Sign x={960} y={FLOOR - 70} text={st?.sign ?? 'BCE · FRANCOFORTE'} w={460} bg={EU} fg={GOLD} size={36} />
			</Layer>
			<Layer p={0.85}>
				<Patterned x={-800} y={FLOOR} w={3500} h={700} fill="#8A8A86" pattern="tiles" cell={110} />
			</Layer>
		</>
	);
};
// EU negotiating room, Brussels (night)
const EuRoom: React.FC<{f: number; st?: any}> = ({f, st}) => {
	const night = st?.night ?? true;
	return (
		<>
			<Layer p={0.75}>
				<Patterned x={-800} y={-400} w={3500} h={FLOOR + 400} fill={night ? '#2A3350' : '#C9D3E0'} pattern="panels" cell={90} />
				<rect x={110} y={120} width={420} height={300} fill="#141C30" {...O} strokeWidth={7} />
				{Array.from({length: 9}).map((_, i) => <rect key={i} x={130 + ((i * 47) % 380)} y={250 + ((i * 31) % 150)} width={26} height={18} fill={GOLD} opacity={0.75} />)}
				<circle cx={430} cy={180} r={26} fill="#F4F1EA" opacity={0.85} />
				{/* EU flag */}
				<g transform="translate(960,230)">
					<rect x={-230} y={-150} width={460} height={300} fill={EU} {...O} strokeWidth={6} />
					{Array.from({length: 12}).map((_, i) => {
						const a = (i / 12) * Math.PI * 2;
						return <text key={i} x={Math.cos(a) * 100} y={Math.sin(a) * 100 + 12} textAnchor="middle" fontSize={40} fill={GOLD}>★</text>;
					})}
				</g>
				<WallClock x={1500} y={190} r={56} t={st?.clock ?? 90} />
				<text x={1500} y={290} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={34} fill="#F4F1EA">Bruxelles</text>
				{/* long table */}
				<rect x={-600} y={500} width={3100} height={40} rx={10} fill="#5A3A24" {...O} />
				{Array.from({length: 10}).map((_, i) => (
					<g key={i} transform={`translate(${-300 + i * 300},500)`}>
						<rect x={-50} y={-14} width={100} height={14} fill="#F4F1EA" stroke={INK} strokeWidth={2} />
						<path d="M 30 -10 L 30 -70" stroke="#333" strokeWidth={4} />
						<circle cx={30} cy={-74} r={7} fill="#333" />
					</g>
				))}
				{(night ? [300, 900, 1500] : []).map((lx) => <circle key={lx} cx={lx} cy={480} r={260} fill="#FFD98A" opacity={0.12} />)}
			</Layer>
			<Layer p={0.85}>
				<Patterned x={-800} y={FLOOR} w={3500} h={700} fill={night ? '#2A2A3A' : '#8E8676'} pattern="planks" cell={120} />
			</Layer>
		</>
	);
};
SETS.bar = {bg: '#F2DDA8', g: 'none', C: ({f, st}) => <BarBack f={f} st={st} />};
SETS.ecb = {bg: '#C9DCEA', g: 'day', C: ({f, st}) => <EcbBack f={f} st={st} />};
SETS.ecbNight = {bg: '#141C30', g: 'night', C: ({f, st}) => <EcbBack f={f} st={{...st, night: true}} />};
SETS.eu = {bg: '#2A3350', g: 'none', C: ({f, st}) => <EuRoom f={f} st={st} />};
SETS.lisbon = {bg: '#C9D8E0', g: 'day', C: ({f}) => <ParisBack f={f} sign="UNIVERSIDADE DE LISBOA" />};
SETS.markets = {bg: '#1E2A38', g: 'night', C: ({f}) => <StocksBack f={f} up={false} />};

// =====================================================================
// inserts
// =====================================================================
const Board: React.FC<{bg: string; f: number; len: number; children: React.ReactNode; c0?: Cam; c1?: Cam; pattern?: any}> = ({bg, f, len, children, c0 = {x: 960, y: 540, zoom: 1.0}, c1, pattern = 'panels'}) => {
	const c = camAt(f, len, c0, c1 ?? {...c0, zoom: c0.zoom * 1.08}, {kind: 'creep'});
	return (
		<Wrap g="none">
			<Scene cam={c} bg={bg}>
				<Layer p={0.8}>
					<Patterned x={-500} y={-400} w={2900} h={1900} fill={bg} pattern={pattern} cell={90} />
					<LightDisc cx={960} cy={500} r={700} o={0.3} />
				</Layer>
				<Layer>{children}</Layer>
			</Scene>
		</Wrap>
	);
};
const Tag: React.FC<{x: number; y: number; t: string; c?: string; size?: number; rot?: number; op?: number}> = ({x, y, t, c = INK, size = 40, rot = 0, op = 1}) => (
	<text x={x} y={y} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={size} fill={c} transform={`rotate(${rot},${x},${y})`} opacity={op}>{t}</text>
);

// 1) where a card payment travels: Rome -> card network (USA) -> Rome, or stays in Europe
const Route: React.FC<TP> = ({f, len, p}) => {
	const eu = p.mode === 'eu';
	const rome: [number, number] = [1600, 640];
	const hub: [number, number] = eu ? [1250, 300] : [330, 230];
	const t1 = clamp((f - 10) / 26);
	const t2 = clamp((f - 40) / 26);
	const arc = (a: [number, number], b: [number, number], h: number) => `M ${a[0]} ${a[1]} Q ${(a[0] + b[0]) / 2} ${Math.min(a[1], b[1]) - h} ${b[0]} ${b[1]}`;
	const along = (a: [number, number], b: [number, number], h: number, t: number): [number, number] => {
		const cx = (a[0] + b[0]) / 2;
		const cy = Math.min(a[1], b[1]) - h;
		return [(1 - t) * (1 - t) * a[0] + 2 * (1 - t) * t * cx + t * t * b[0], (1 - t) * (1 - t) * a[1] + 2 * (1 - t) * t * cy + t * t * b[1]];
	};
	const H = eu ? 160 : 260;
	const tok = f < 40 ? along(rome, hub, H, easeInOut(t1)) : along(hub, rome, H * 0.6, easeInOut(t2));
	const col = eu ? '#2E8B57' : PALETTE.red;
	return (
		<Board bg="#7FB4D8" f={f} len={len} pattern="dots" c0={{x: 960, y: 480, zoom: 1.0}} c1={{x: 960, y: 470, zoom: 1.08}}>
			{/* two shores: America (left) and Europe (right), ocean between */}
			{Array.from({length: 16}).map((_, i) => <path key={i} d={`M ${640 + (i % 4) * 90} ${560 + Math.floor(i / 4) * 110} q 20 -12 40 0 t 40 0`} stroke="#A8D0EA" strokeWidth={5} fill="none" />)}
			<rect x={-300} y={600} width={900} height={600} rx={40} fill="#E8D9A8" {...O} strokeWidth={5} />
			<rect x={1040} y={600} width={1200} height={600} rx={40} fill="#E8D9A8" {...O} strokeWidth={5} />
			{/* US skyline */}
			{[[60, 260], [150, 360], [250, 200], [330, 300], [440, 230], [520, 170]].map(([x, h], i) => (
				<g key={i}>
					<rect x={x} y={600 - h} width={80} height={h} fill={['#8A9AAE', '#6E7E92', '#A8B4C4'][i % 3]} {...O} strokeWidth={4} />
					{Array.from({length: Math.floor(h / 50)}).map((_, k) => <rect key={k} x={x + 16} y={620 - h + k * 50} width={48} height={14} fill="#DDE6F0" />)}
				</g>
			))}
			{/* European old town + colosseum near Rome */}
			{[[1080, 150, '#E8B880'], [1170, 190, '#D9A06A'], [1460, 160, '#E8C9A0'], [1720, 140, '#D9A06A'], [1820, 180, '#E8B880']].map(([x, h, c], i) => (
				<g key={i}>
					<rect x={x as number} y={600 - (h as number)} width={80} height={h as number} fill={c as string} {...O} strokeWidth={4} />
					<path d={`M ${(x as number) - 8} ${600 - (h as number)} L ${(x as number) + 40} ${560 - (h as number)} L ${(x as number) + 88} ${600 - (h as number)} Z`} fill="#B85A3A" {...O} strokeWidth={4} />
				</g>
			))}
			<g transform="translate(1600,600)">
				<path d="M -110 0 L -110 -120 Q 0 -150 110 -120 L 110 0 Z" fill="#E8C9A0" {...O} strokeWidth={5} />
				{[-80, -40, 0, 40, 80].map((ax) => <path key={ax} d={`M ${ax - 14} -10 L ${ax - 14} -50 Q ${ax} -66 ${ax + 14} -50 L ${ax + 14} -10 Z`} fill="#8A6A44" stroke={INK} strokeWidth={2.5} />)}
				{[-80, -40, 0, 40, 80].map((ax) => <path key={ax} d={`M ${ax - 12} -76 L ${ax - 12} -100 Q ${ax} -112 ${ax + 12} -100 L ${ax + 12} -76 Z`} fill="#8A6A44" stroke={INK} strokeWidth={2.5} />)}
			</g>
			<Tag x={300} y={700} t="Stati Uniti" c="#5A4A2A" size={44} />
			<Tag x={1300} y={700} t="Europa" c="#5A4A2A" size={44} />
			<path d={arc(rome, hub, H)} stroke={col} strokeWidth={6} strokeDasharray="18 12" fill="none" opacity={t1 > 0 ? 1 : 0} />
			{f > 40 && <path d={arc(hub, rome, H * 0.6)} stroke={col} strokeWidth={6} strokeDasharray="18 12" fill="none" />}
			{/* Rome pin + bar */}
			<g transform={`translate(${rome[0]},${rome[1]})`}>
				<circle r={16} fill={PALETTE.red} {...O} strokeWidth={4} />
				<g transform="translate(90,60) scale(0.45)"><Cup x={0} y={0} f={f} /></g>
				<Tag x={-70} y={80} t="Roma" size={40} />
			</g>
			{/* hub */}
			<g transform={`translate(${hub[0]},${hub[1]})`}>
				<rect x={-90} y={-70} width={180} height={110} rx={12} fill={eu ? EU : '#2A2E36'} {...O} strokeWidth={5} />
				{eu ? <text x={0} y={6} textAnchor="middle" fontFamily={CAPS} fontSize={40} fill={GOLD}>€ BCE</text> : [0, 1, 2].map((k) => <rect key={k} x={-70} y={-54 + k * 30} width={140} height={18} rx={4} fill="#5A606A" />)}
				{!eu && [0, 1, 2].map((k) => <circle key={k} cx={56} cy={-45 + k * 30} r={5} fill={f % 20 < 10 ? '#8FD23F' : '#3A6A2A'} />)}
				<Tag x={0} y={90} t={p.hubLabel ?? (eu ? 'circuito europeo' : 'circuito')} size={34} c="#1A1A1A" />
			</g>
			{/* travelling card */}
			{f > 8 && (
				<g transform={`translate(${tok[0]},${tok[1]}) rotate(${Math.sin(f / 5) * 8})`}>
					<rect x={-34} y={-22} width={68} height={44} rx={6} fill={GOLD} {...O} strokeWidth={4} />
					<rect x={-24} y={-10} width={16} height={12} fill="#C9A24A" stroke={INK} strokeWidth={2} />
				</g>
			)}
			{p.timer && <Tag x={960} y={980} t={`${(Math.min(f, 66) / 132).toFixed(1).replace('.', ',')} s`} size={64} c="#1A1A1A" />}
		</Board>
	);
};

// 2) the €1,20 coffee: who gets what
const CoffeeSplit: React.FC<TP> = ({f, len, abs, p}) => {
	const fee = p.fee ?? 0.06; // visual exaggeration of the fee slice
	const cut = easeOut(clamp((f - (p.cutAt ?? 18)) / 12));
	const drop = p.free ? easeInOut(clamp((f - (p.freeAt ?? 30)) / 14)) : 0;
	const R = 220;
	const a0 = -Math.PI / 2;
	const a1 = a0 + Math.PI * 2 * fee * 3;
	const slice = `M 0 0 L ${Math.cos(a0) * R} ${Math.sin(a0) * R} A ${R} ${R} 0 0 1 ${Math.cos(a1) * R} ${Math.sin(a1) * R} Z`;
	const rest = `M 0 0 L ${Math.cos(a1) * R} ${Math.sin(a1) * R} A ${R} ${R} 0 1 1 ${Math.cos(a0) * R} ${Math.sin(a0) * R} Z`;
	return (
		<Board bg={p.bg ?? '#C9A06A'} f={f} len={len} pattern="planks">
			<g transform="translate(560,600)">
				<Cup x={0} y={80} s={2.2} f={abs} />
				<g transform="translate(-40,-330)">
					<path d="M -150 20 L 110 20 L 160 70 L 110 120 L -150 120 Z" fill="#F4F1EA" {...O} strokeWidth={5} />
					<text x={-20} y={92} textAnchor="middle" fontFamily={CAPS} fontSize={64} fill={PALETTE.red}>€ 1,20</text>
				</g>
			</g>
			<g transform="translate(1340,540)">
				<path d={rest} fill="#8FBF6A" {...O} strokeWidth={6} />
				<g transform={`translate(${cut * 70 + drop * 300},${-cut * 50 + drop * 700}) rotate(${drop * 40})`} opacity={1 - drop}>
					<path d={slice} fill={PALETTE.red} {...O} strokeWidth={6} />
				</g>
				<Tag x={-30} y={60} t={p.restLabel ?? 'al barista'} size={46} c="#1A1A1A" />
				{cut > 0.5 && drop < 0.5 && <Tag x={250} y={-260} t={p.feeLabel ?? 'commissioni'} size={42} c={PALETTE.red} rot={-6} />}
				{p.free && drop > 0.9 && <Tag x={0} y={340} t={p.freeLabel ?? 'sotto 10 €: zero commissioni'} size={44} c="#1F7A3A" />}
			</g>
		</Board>
	);
};

// 3) phone wallet / offline tap
export const Phone: React.FC<{x: number; y: number; s?: number; children?: React.ReactNode; rot?: number}> = ({x, y, s = 1, children, rot = 0}) => (
	<g transform={`translate(${x},${y}) scale(${s}) rotate(${rot})`}>
		<rect x={-150} y={-300} width={300} height={600} rx={40} fill="#1A1A1A" {...O} strokeWidth={6} />
		<rect x={-132} y={-270} width={264} height={530} rx={18} fill="#F4F1EA" />
		<rect x={-40} y={-290} width={80} height={10} rx={5} fill="#444" />
		{children}
	</g>
);
const Wallet: React.FC<TP> = ({f, len, abs, p}) => {
	const bal = p.to ? (f < (p.at ?? 10) ? p.from ?? 0 : countValue(f - (p.at ?? 10), p.dur ?? 20, p.from ?? 0, p.to)) : p.bal ?? 120;
	const off = p.offline;
	const meet = easeInOut(clamp((f - 8) / 18));
	const hop = clamp((f - 30) / 16);
	const screen = (label: string, v: number | string, sub?: string) => (
		<g>
			<rect x={-132} y={-270} width={264} height={90} rx={18} fill={EU} />
			<text x={0} y={-216} textAnchor="middle" fontFamily={CAPS} fontSize={30} fill={GOLD}>€ DIGITALE</text>
			<text x={0} y={-130} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={30} fill="#555">{label}</text>
			<text x={0} y={-60} textAnchor="middle" fontFamily={CAPS} fontSize={64} fill="#1A1A1A">{typeof v === 'number' ? `€ ${fmt(v)}` : v}</text>
			{sub && <text x={0} y={-10} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={26} fill="#1F7A3A">{sub}</text>}
			{[0, 1].map((k) => <rect key={k} x={-110} y={40 + k * 80} width={220} height={60} rx={14} fill={k ? '#E8E2D4' : '#2E8B57'} stroke={INK} strokeWidth={3} />)}
			<text x={0} y={80} textAnchor="middle" fontFamily={CAPS} fontSize={28} fill="#fff">PAGA</text>
			<text x={0} y={160} textAnchor="middle" fontFamily={CAPS} fontSize={28} fill="#333">RICEVI</text>
		</g>
	);
	if (!off)
		return (
			<Board bg={p.bg ?? '#3A5A8A'} f={f} len={len}>
				<Phone x={960} y={560} s={1.25} rot={Math.sin(abs / 40) * 2}>{screen(p.label ?? 'saldo', bal, p.sub)}</Phone>
				{(p.tags ?? []).map((t: any, i: number) => f >= t.at && <Tag key={i} x={t.x} y={t.y} t={t.t} size={48} c="#F4F1EA" rot={t.rot ?? 0} op={clamp((f - t.at) / 6)} />)}
			</Board>
		);
	const xa = lerp(420, 800, meet);
	const xb = lerp(1500, 1120, meet);
	const coin: [number, number] = [lerp(xa + 60, xb - 60, easeInOut(hop)), 380 - Math.sin(hop * Math.PI) * 160];
	return (
		<Board bg={p.bg ?? '#2C3E50'} f={f} len={len}>
			<Phone x={xa} y={600} s={0.95} rot={8}>{screen(p.names?.[0] ?? 'Anna', hop > 0.9 ? (p.a1 ?? 108.8) : (p.a0 ?? 110), undefined)}</Phone>
			<Phone x={xb} y={600} s={0.95} rot={-8}>{screen(p.names?.[1] ?? 'Marco', hop > 0.9 ? (p.b1 ?? 1.2) : (p.b0 ?? 0), undefined)}</Phone>
			{hop > 0 && hop < 1 && (
				<g transform={`translate(${coin[0]},${coin[1]})`}>
					<circle r={36} fill={GOLD} {...O} strokeWidth={5} />
					<text y={14} textAnchor="middle" fontFamily={CAPS} fontSize={40} fill={INK}>€</text>
				</g>
			)}
			{/* no-network icon */}
			<g transform="translate(960,180)">
				{[0, 1, 2].map((k) => <path key={k} d={`M ${-40 - k * 30} ${-k * 26} Q 0 ${-50 - k * 40} ${40 + k * 30} ${-k * 26}`} stroke="#F4F1EA" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.5} />)}
				<circle cx={0} cy={14} r={10} fill="#F4F1EA" />
				<path d="M -110 -120 L 110 60" stroke={PALETTE.red} strokeWidth={14} strokeLinecap="round" />
				<Tag x={0} y={110} t="offline" size={48} c="#F4F1EA" />
			</g>
		</Board>
	);
};

// 4) the holding cap: a glass jar that fills to ~3.000 €, overflow pipes to the normal bank account
const CapJar: React.FC<TP> = ({f, len, abs, p}) => {
	const fill = easeOut(clamp((f - 6) / 40));
	const cap = p.cap ?? 0.72;
	const level = Math.min(fill, cap);
	const over = clamp((fill - cap) / (1 - cap));
	const H = 520;
	return (
		<Board bg={p.bg ?? '#E8DCC0'} f={f} len={len} pattern="dots">
			<g transform="translate(720,840)">
				<path d={`M -200 0 L -200 ${-H} M 200 0 L 200 ${-H}`} stroke={INK} strokeWidth={6} />
				<rect x={-196} y={-H * level} width={392} height={H * level} fill="#F2C744" opacity={0.85} />
				{Array.from({length: Math.round(level * 26)}).map((_, i) => <ellipse key={i} cx={-150 + ((i * 73) % 300)} cy={-14 - i * (H / 26) * 0.95} rx={36} ry={10} fill="#E8B23A" stroke={INK} strokeWidth={2.5} />)}
				<path d={`M -200 0 L 200 0`} stroke={INK} strokeWidth={8} />
				<path d={`M -230 ${-H * cap} L 230 ${-H * cap}`} stroke={PALETTE.red} strokeWidth={6} strokeDasharray="20 12" />
				<Tag x={0} y={-H * cap - 24} t={p.capLabel ?? 'tetto ~3.000 € (Lagarde)'} size={40} c={PALETTE.red} />
				<Tag x={0} y={70} t={p.jarLabel ?? 'euro digitale'} size={44} />
				{/* overflow pipe */}
				<path d={`M 200 ${-H * cap + 10} L 420 ${-H * cap + 10} L 420 -120 L 640 -120`} stroke="#8A8F98" strokeWidth={34} fill="none" strokeLinejoin="round" />
				{over > 0 &&
					[0, 1, 2].map((k) => {
						const u = (f / 14 + k / 3) % 1;
						const pts: [number, number] = u < 0.4 ? [lerp(200, 420, u / 0.4), -H * cap + 10] : u < 0.7 ? [420, lerp(-H * cap + 10, -120, (u - 0.4) / 0.3)] : [lerp(420, 640, (u - 0.7) / 0.3), -120];
						return <circle key={k} cx={pts[0]} cy={pts[1]} r={14} fill={GOLD} stroke={INK} strokeWidth={3} />;
					})}
				<g transform="translate(780,-60)">
					<rect x={-130} y={-180} width={260} height={180} fill="#D8D0C0" {...O} strokeWidth={5} />
					<path d="M -150 -180 L 0 -260 L 150 -180 Z" fill="#B8B0A0" {...O} strokeWidth={5} />
					{[-80, -27, 27, 80].map((cx) => <rect key={cx} x={cx - 12} y={-160} width={24} height={150} fill="#F4F1EA" stroke={INK} strokeWidth={3} />)}
					<Tag x={0} y={50} t="conto in banca" size={40} />
				</g>
			</g>
		</Board>
	);
};

// 5) timeline 2026 -> 2027 -> 2029
const Timeline: React.FC<TP> = ({f, len, p}) => {
	const steps: {y: string; t: string; at: number; q?: boolean}[] = p.steps;
	const cur = steps.reduce((k, s, i) => (f >= s.at ? i : k), 0);
	const xs = steps.map((_, i) => 360 + (i * 1200) / Math.max(1, steps.length - 1));
	const mx = lerp(xs[Math.max(0, cur - 1)], xs[cur], easeInOut(clamp((f - steps[cur].at) / 14)));
	return (
		<Board bg="#2C3E50" f={f} len={len}>
			<path d={`M 260 560 L 1660 560`} stroke="#F4F1EA" strokeWidth={10} strokeLinecap="round" />
			{steps.map((s, i) => (
				<g key={i} opacity={f >= s.at ? 1 : 0.35}>
					<circle cx={xs[i]} cy={560} r={30} fill={f >= s.at ? GOLD : '#5A6A7A'} {...O} strokeWidth={5} />
					<text x={xs[i]} y={470} textAnchor="middle" fontFamily={CAPS} fontSize={76} fill="#F4F1EA">{s.y}{s.q ? '?' : ''}</text>
					<text x={xs[i]} y={660} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={40} fill="#F4F1EA">{s.t}</text>
				</g>
			))}
			<g transform={`translate(${mx},560)`}>
				<path d="M 0 -60 L -26 -110 L 26 -110 Z" fill={PALETTE.red} {...O} strokeWidth={4} />
			</g>
		</Board>
	);
};

// 6) bank run: phones swiping money out of a bank (panic)
const Run: React.FC<TP> = ({f, len, abs, p}) => {
	const S = SETS.branch;
	const c = camAt(f, len, {x: 960, y: 470, zoom: 1.08}, {x: 960, y: 450, zoom: 1.2}, {kind: 'creep'});
	const who = ['PE', 'SV', 'M', 'V1', 'V2', 'V3', 'V4', 'V5', 'GI'];
	return (
		<Wrap g="day">
			<Scene cam={c} bg={S.bg}>
				<S.C f={abs} />
				<Layer>
					{who.map((o, i) => (
						<g key={i}>
							<ActorFromSpec a={{o, x: 260 + i * 175, v: i % 2 ? '3q' : 'front', m: i % 3 === 0, e: i % 2 ? 'panic' : 'concerned', pose: 'holding', held: 'phone', s: 0.95, y: (i % 2) * 10, marks: i % 3 ? undefined : ['sweat']}} f={f} len={len} abs={abs + i * 5} />
							{f > 10 + i * 3 && [0, 1].map((k) => {
								const u = ((f - 10 - i * 3) / 20 + k / 2) % 1;
								return <text key={k} x={260 + i * 175 + 30} y={FEET - 330 - u * 260} textAnchor="middle" fontFamily={CAPS} fontSize={40} fill="#2E8B57" opacity={1 - u}>€</text>;
							})}
						</g>
					))}
				</Layer>
			</Scene>
		</Wrap>
	);
};

// =====================================================================
// 3D title: a toon euro coin spinning over a coffee cup
// =====================================================================
const gradient = (() => {
	const t = new THREE.DataTexture(new Uint8Array([110, 185, 255]), 3, 1, THREE.RedFormat);
	t.minFilter = THREE.NearestFilter;
	t.magFilter = THREE.NearestFilter;
	t.needsUpdate = true;
	return t;
})();
const faceTex = () => {
	const c = document.createElement('canvas');
	c.width = 512;
	c.height = 512;
	const g = c.getContext('2d')!;
	g.fillStyle = '#E8B23A';
	g.beginPath();
	g.arc(256, 256, 256, 0, Math.PI * 2);
	g.fill();
	g.fillStyle = '#C9A24A';
	g.beginPath();
	g.arc(256, 256, 200, 0, Math.PI * 2);
	g.fill();
	g.fillStyle = '#1F3A8A';
	g.font = 'bold 300px sans-serif';
	g.textAlign = 'center';
	g.textBaseline = 'middle';
	g.fillText('€', 256, 270);
	g.fillStyle = '#FFF2B0';
	for (let i = 0; i < 12; i++) {
		const a = (i / 12) * Math.PI * 2;
		g.font = 'bold 40px sans-serif';
		g.fillText('★', 256 + Math.cos(a) * 228, 256 + Math.sin(a) * 228);
	}
	const t = new THREE.CanvasTexture(c);
	t.colorSpace = THREE.SRGBColorSpace;
	return t;
};
const CamRig: React.FC<{pos: [number, number, number]; look: [number, number, number]}> = ({pos, look}) => {
	const {camera} = useThree();
	React.useLayoutEffect(() => {
		camera.position.set(...pos);
		camera.lookAt(...look);
		camera.updateProjectionMatrix();
	}, [pos, look, camera]);
	return null;
};
const Coin3D: React.FC = () => {
	const f = useCurrentFrame();
	const {width, height, durationInFrames} = useVideoConfig();
	const t = interpolate(f, [0, durationInFrames], [0, 1], {easing: Easing.inOut(Easing.cubic)});
	const tex = useMemo(() => faceTex(), []);
	const spin = f * 0.06;
	const bob = Math.sin(f / 14) * 0.12;
	const r = lerp(7.2, 5.8, t);
	const ang = lerp(-0.35, 0.25, t);
	return (
		<ThreeCanvas width={width} height={height} style={{background: 'linear-gradient(180deg,#0E1638 0%,#1F3A8A 60%,#3A2A5A 100%)'}}>
			<CamRig pos={[Math.sin(ang) * r - 2.6, 2.2, Math.cos(ang) * r]} look={[-2.6, 1.4, 0]} />
			<ambientLight intensity={0.9} />
			<directionalLight position={[4, 8, 6]} intensity={1.6} color="#FFF0D0" />
			<spotLight position={[0, 7, 3]} angle={0.5} intensity={70} penumbra={0.6} color="#FFE8B8" />
			<pointLight position={[-3, 3, 2]} intensity={20} distance={12} color="#6A9AFF" />
			{/* saucer + cup */}
			<mesh position={[0, -0.5, 0]}>
				<cylinderGeometry args={[1.9, 1.6, 0.2, 48]} />
				<meshToonMaterial color="#F4F1EA" gradientMap={gradient} />
			</mesh>
			<mesh position={[0, 0.25, 0]}>
				<cylinderGeometry args={[1.0, 0.75, 1.3, 40]} />
				<meshToonMaterial color="#F7F4EC" gradientMap={gradient} />
			</mesh>
			<mesh position={[0, 0.25, 0]} scale={1.05}>
				<cylinderGeometry args={[1.0, 0.75, 1.3, 40]} />
				<meshBasicMaterial color="#111111" side={THREE.BackSide} />
			</mesh>
			<mesh position={[0, 0.89, 0]}>
				<cylinderGeometry args={[0.92, 0.92, 0.04, 40]} />
				<meshToonMaterial color="#5A3418" gradientMap={gradient} />
			</mesh>
			{/* coin */}
			<group position={[0, 2.7 + bob, 0]} rotation={[0, spin, 0.15]}>
				<mesh rotation={[Math.PI / 2, 0, 0]}>
					<cylinderGeometry args={[1.2, 1.2, 0.18, 64]} />
					<meshToonMaterial color="#C9A24A" gradientMap={gradient} />
				</mesh>
				<mesh position={[0, 0, 0.095]}>
					<circleGeometry args={[1.2, 64]} />
					<meshToonMaterial map={tex} gradientMap={gradient} />
				</mesh>
				<mesh position={[0, 0, -0.095]} rotation={[0, Math.PI, 0]}>
					<circleGeometry args={[1.2, 64]} />
					<meshToonMaterial map={tex} gradientMap={gradient} />
				</mesh>
				<mesh rotation={[Math.PI / 2, 0, 0]} scale={1.04}>
					<cylinderGeometry args={[1.2, 1.2, 0.18, 64]} />
					<meshBasicMaterial color="#111111" side={THREE.BackSide} />
				</mesh>
			</group>
			{/* drifting stars */}
			{Array.from({length: 12}).map((_, i) => {
				const a = (i / 12) * Math.PI * 2 + f * 0.01;
				return (
					<mesh key={i} position={[Math.cos(a) * 3.2, 2.6 + Math.sin(a) * 1.6, Math.sin(a) * 1.2 - 1]}>
						<octahedronGeometry args={[0.13, 0]} />
						<meshBasicMaterial color="#F2C744" />
					</mesh>
				);
			})}
		</ThreeCanvas>
	);
};

Object.assign(TEMPLATES2, {route: Route, coffee: CoffeeSplit, wallet: Wallet, capJar: CapJar, timeline: Timeline, run: Run, coin3d: () => <Coin3D />});
export const _eur = {isBlinking, Plant, Window, Character};
