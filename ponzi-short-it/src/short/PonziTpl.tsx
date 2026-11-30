import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Layer} from '../camera/Camera';
import {INK, Outfit, PALETTE, EXTRAS} from '../rig/outfits';
import {CAPS, HAND} from '../ui/Fonts';
import {clamp, easeOut, lerp} from '../lib';
import {OUTLINE as O, Patterned, Sign, Window} from '../sets/prims';
import {FLOOR} from '../sets/Sets';
import {VillageBack} from '../sets/Sets3';
import {CAST, SETS} from '../scenes/Tpl2';
import {VTPL} from './ShortTpl';

// ---------------- cast ----------------
const PONZI: Outfit = {name: 'Carlo Ponzi', skin: '#E8C29E', skinShade: '#C59A76', hair: 'sidepart', hairColor: '#1E1612', hairHighlight: '#4A3A30', hat: 'bowler', hatColor: '#D8B870', body: '#E8DCC0', bodyShade: '#CDBF9E', hem: '#A8987A', inner: '#F4F1EA', collar: 'lapel', tie: '#C33631', buttons: true, legs: '#CDBF9E', shoes: '#3A2418'};
const PONZI_OLD: Outfit = {...PONZI, name: 'Ponzi, 1949', hat: undefined, hair: 'bald', hairColor: '#C8C4BE', hairHighlight: '#E8E4DE', body: '#6E5A44', bodyShade: '#55452F', hem: '#3A2E1C', tie: '#4A3A30', legs: '#4A3A2E'};
const PONZI_YOUNG: Outfit = {...PONZI, name: 'Ponzi, young', hat: 'flatcap', hatColor: '#5A4A3A', body: '#6E5A44', bodyShade: '#55452F', hem: '#3A2E1C', tie: undefined, collar: 'shirt', legs: '#3A3026'};
const REPORTER: Outfit = {name: 'Reporter 1920', skin: '#EFCBA8', skinShade: '#CDA07C', hair: 'short', hairColor: '#6A4632', hairHighlight: '#8A6450', hat: 'flatcap', hatColor: '#4A4A54', body: '#5A6E8A', bodyShade: '#45566E', hem: '#2E3A4A', inner: '#F4F1EA', collar: 'shirt', tie: '#2C3E50', legs: '#3A3A44', shoes: '#111'};
const COP20: Outfit = {name: 'Boston police 1920', skin: '#E6C09C', skinShade: '#C39874', hair: 'short', hairColor: '#3A2A20', hairHighlight: '#5A4A40', facial: 'mustache', facialColor: '#3A2A20', hat: 'kepi', hatColor: '#1E2A44', body: '#1E2A44', bodyShade: '#141D30', hem: '#0E1422', inner: '#1E2A44', collar: 'lapel', buttons: true, badge: '#C9A94A', legs: '#141D30', shoes: '#111'};
const LADY20: Outfit = {name: 'Investor (woman)', skin: '#F0CDAD', skinShade: '#CFA685', hair: 'bun', hairColor: '#5A3A22', hairHighlight: '#8A5A3A', hat: 'beret', hatColor: '#7A2E3A', body: '#7A5A8A', bodyShade: '#5E4470', hem: '#40304E', inner: '#F4F1EA', collar: 'shirt', legs: '#2C2C34', shoes: '#111'};
const MAN20: Outfit = {name: 'Investor (bowler)', skin: '#E4BC94', skinShade: '#C1946C', hair: 'short', hairColor: '#2A2018', hairHighlight: '#5A4A3A', facial: 'mustache', facialColor: '#2A2018', hat: 'bowler', hatColor: '#2A2A2A', body: '#4A4A54', bodyShade: '#36363E', hem: '#22222A', inner: '#F4F1EA', collar: 'lapel', tie: '#2E5A3A', buttons: true, legs: '#2A2A30', shoes: '#111'};
const WORKER20: Outfit = {name: 'Investor (worker)', skin: '#D9A77F', skinShade: '#B5825C', hair: 'short', hairColor: '#1A1410', hairHighlight: '#4A3A30', hat: 'flatcap', hatColor: '#6E5A3A', body: '#8A6A4A', bodyShade: '#6E5236', hem: '#4E3A26', inner: '#E8E1D3', collar: 'shirt', legs: '#3A3A44', shoes: '#111'};
Object.assign(CAST, {PZ: PONZI, PO: PONZI_OLD, PY: PONZI_YOUNG, RP: REPORTER, CO: COP20, LD: LADY20, MB: MAN20, WK: WORKER20, E1: EXTRAS[0], E2: EXTRAS[2]});

// ---------------- Boston 1920 street / office ----------------
const BostonBack: React.FC<{f: number; st?: any}> = ({st}) => (
	<>
		<Layer p={0.7}>
			<Patterned x={-700} y={-300} w={3300} h={FLOOR + 300} fill="#9A5A44" pattern="brick" cell={60} />
			{[260, 560, 1360, 1660].map((x) => (
				<Window key={x} x={x - 90} y={150} w={180} h={230} sky="#C9D8E0" bands={false} view="city" />
			))}
			<rect x={700} y={250} width={520} height={440} fill="#3A2A20" {...O} />
			<rect x={740} y={300} width={200} height={300} fill="#C9D8E0" opacity={0.85} {...O} />
			<rect x={980} y={300} width={200} height={390} fill="#6E4726" {...O} />
			<circle cx={1150} cy={500} r={8} fill="#F2C744" stroke={INK} strokeWidth={2} />
			<Sign x={960} y={200} text={st?.sign ?? 'SECURITIES EXCHANGE CO.'} w={620} bg="#1E3A2E" fg="#F2C744" size={38} />
		</Layer>
		<Layer p={0.85}>
			<Patterned x={-700} y={FLOOR} w={3300} h={600} fill="#8A8A86" pattern="tiles" cell={110} />
		</Layer>
	</>
);
SETS.boston = {bg: '#9A5A44', g: 'sepia', C: BostonBack};

const RoomRio: React.FC<{f: number}> = () => (
	<>
		<Layer p={0.7}>
			<Patterned x={-700} y={-300} w={3300} h={FLOOR + 300} fill="#7A6A54" pattern="planks" cell={70} />
			<Window x={820} y={160} w={280} h={260} sky="#F0B789" bands={false} view="trees" />
			<rect x={1180} y={480} width={300} height={210} fill="#E8E1D3" {...O} />
			<rect x={1180} y={440} width={80} height={50} rx={10} fill="#F4F1EA" {...O} />
		</Layer>
		<Layer p={0.85}>
			<Patterned x={-700} y={FLOOR} w={3300} h={600} fill="#6E5A44" pattern="planks" cell={110} />
		</Layer>
	</>
);
SETS.lugo = {bg: '#BFD8E8', g: 'sepia', C: ({f}) => <VillageBack f={f} town="LUGO" lake="ROMAGNA" />};
SETS.rio = {bg: '#7A6A54', g: 'sepia', C: RoomRio};

// ---------------- native vertical inserts ----------------
type P = {f: number; len: number; abs: number; p: any};
const Bg: React.FC<{c: string}> = ({c}) => <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 40%, ${c} 0%, ${c} 35%, #0B0F16 100%)`}} />;

const Coupon: React.FC<{w?: number; label?: string}> = ({w = 760, label}) => (
	<div style={{width: w, background: '#DCEBDD', border: `6px solid ${INK}`, borderRadius: 10, padding: 16, boxShadow: '0 12px 0 rgba(0,0,0,0.35)'}}>
		<div style={{border: '5px dashed #2E6B4A', padding: '18px 22px', display: 'flex', alignItems: 'center', gap: 22}}>
			<div style={{width: w * 0.2, height: w * 0.24, background: '#F4F1EA', border: `4px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: CAPS, fontSize: w * 0.05, color: '#2E6B4A', textAlign: 'center'}}>UPU</div>
			<div style={{flex: 1}}>
				<div style={{fontFamily: CAPS, fontSize: w * 0.05, color: '#2E6B4A'}}>UNIONE POSTALE UNIVERSALE</div>
				<div style={{fontFamily: CAPS, fontSize: w * 0.068, color: INK, lineHeight: 1.05, marginTop: 8}}>{label ?? 'BUONO DI RISPOSTA INTERNAZIONALE'}</div>
			</div>
		</div>
	</div>
);

const CouponV: React.FC<P> = ({f, len}) => {
	const d = easeOut(f / 10);
	return (
		<AbsoluteFill>
			<Bg c="#2C4A3A" />
			<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', paddingBottom: 300}}>
				<div style={{transform: `translateY(${(1 - d) * -600}px) rotate(${lerp(-12, -4, d)}deg) scale(${lerp(1, 1.08, f / len)})`}}>
					<Coupon w={820} />
				</div>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

const Flag: React.FC<{c: string[]; w: number; h: number}> = ({c, w, h}) => (
	<div style={{display: 'flex', width: w, height: h, border: `4px solid ${INK}`}}>
		{c.map((x, i) => (
			<div key={i} style={{flex: 1, background: x}} />
		))}
	</div>
);
const UsFlag: React.FC<{w: number; h: number}> = ({w, h}) => (
	<div style={{position: 'relative', width: w, height: h, border: `4px solid ${INK}`, background: 'repeating-linear-gradient(180deg, #C33631 0, #C33631 ' + h / 7 + 'px, #F4F1EA ' + h / 7 + 'px, #F4F1EA ' + (2 * h) / 7 + 'px)'}}>
		<div style={{position: 'absolute', left: 0, top: 0, width: w * 0.42, height: h * 0.54, background: '#1F3A8A'}} />
	</div>
);
const ArbV: React.FC<P> = ({f, p}) => {
	const row = (t0: number, flag: string[], name: string, tag: string, tagC: string, y: number) => {
		const d = easeOut((f - t0) / 8);
		if (f < t0) return null;
		return (
			<div style={{position: 'absolute', left: 90, top: y, width: 900, display: 'flex', alignItems: 'center', gap: 30, opacity: d, transform: `translateX(${(1 - d) * -200}px)`}}>
				<div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14}}>
					{name === 'USA' ? <UsFlag w={170} h={110} /> : <Flag c={flag} w={170} h={110} />}
					<div style={{fontFamily: CAPS, fontSize: 52, color: '#F4F1EA'}}>{name}</div>
				</div>
				<div style={{transform: 'rotate(-3deg)'}}>
					<Coupon w={380} label="BUONO POSTALE" />
				</div>
				<div style={{fontFamily: CAPS, fontSize: 50, color: '#fff', background: tagC, border: `5px solid ${INK}`, borderRadius: 14, padding: '10px 18px', transform: 'rotate(6deg)', whiteSpace: 'nowrap'}}>{tag}</div>
			</div>
		);
	};
	const ar = p.arrowAt !== undefined ? easeOut((f - p.arrowAt) / 8) : 0;
	return (
		<AbsoluteFill>
			<Bg c="#2C3E50" />
			{row(p.itAt ?? 0, ['#2E8B57', '#F4F1EA', '#C33631'], 'ITALIA', 'COSTA POCO', '#2E7D32', 230)}
			{row(p.usAt ?? 20, ['#1F3A8A', '#F4F1EA', '#C33631'], 'USA', 'VALE DI PIÙ', '#C9A94A', 700)}
			{f >= (p.arrowAt ?? 1e9) && (
				<svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
					<path d={`M 940 380 C 1060 480, 1060 620, ${lerp(940, 960, ar)} ${lerp(380, 760, ar)}`} stroke="#F2C744" strokeWidth={14} fill="none" strokeLinecap="round" />
					{ar > 0.95 && <path d="M 935 735 L 960 775 L 990 740" stroke="#F2C744" strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
				</svg>
			)}
		</AbsoluteFill>
	);
};

// pyramid of investors: rows of heads, coins flow from the newest (bottom) to the oldest (top)
const Head: React.FC<{x: number; y: number; s: number; c: string; skin: string}> = ({x, y, s, c, skin}) => (
	<g transform={`translate(${x},${y}) scale(${s})`}>
		<rect x={-34} y={20} width={68} height={70} rx={30} fill={c} {...O} />
		<circle cx={0} cy={0} r={34} fill={skin} {...O} />
		<circle cx={-11} cy={-2} r={4} fill={INK} />
		<circle cx={11} cy={-2} r={4} fill={INK} />
	</g>
);
const ROWC = ['#C9A94A', '#2C5AA8', '#2E7D32', '#7A2E3A', '#5A6E8A'];
const SKINS = ['#E8C29E', '#C9946C', '#F0CDAD', '#D9A77F', '#8E5B3C'];
const PyramidV: React.FC<P> = ({f, p}) => {
	const rows = [1, 2, 4, 7];
	const rowY = [300, 520, 740, 960];
	const fall = p.collapseAt !== undefined ? clamp((f - p.collapseAt) / 18) : 0;
	return (
		<AbsoluteFill>
			<Bg c="#3A2A3A" />
			<svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
				{rows.map((n, r) => {
					const t = easeOut((f - (p.rowAt ?? 8) * r) / 8);
					if (t <= 0) return null;
					return Array.from({length: n}).map((_, i) => {
						const x = 540 + (i - (n - 1) / 2) * 140;
						const dy = fall * (r === rows.length - 1 ? 0 : 400 * (1 - r * 0.15)) * (1 + (i % 2) * 0.3);
						return <Head key={`${r}-${i}`} x={x} y={rowY[r] + (1 - t) * 80 + dy} s={r === 0 ? 1.6 : 1.25} c={ROWC[r]} skin={SKINS[(i + r) % 5]} />;
					});
				})}
				{p.coins && f > (p.coinAt ?? 30) &&
					Array.from({length: 6}).map((_, k) => {
						const ph = ((f - (p.coinAt ?? 30)) / 30 + k / 6) % 1;
						const x0 = 540 + ((k % 7) - 3) * 140;
						return <circle key={k} cx={lerp(x0, 540, ph)} cy={lerp(940, 300, ph)} r={16} fill="#F2C744" stroke={INK} strokeWidth={3} opacity={1 - fall} />;
					})}
				{p.labels && (
					<g opacity={clamp((f - 16) / 6)}>
						<text x={540} y={180} textAnchor="middle" fontFamily={CAPS} fontSize={46} fill="#F2C744">CHI È ENTRATO IERI</text>
						<text x={540} y={1110} textAnchor="middle" fontFamily={CAPS} fontSize={46} fill="#F4F1EA">CHI ENTRA OGGI</text>
					</g>
				)}
			</svg>
		</AbsoluteFill>
	);
};

const BarsV: React.FC<P> = ({f, p}) => {
	const a = easeOut((f - 4) / 22);
	const b = easeOut((f - (p.bAt ?? 20)) / 8);
	return (
		<AbsoluteFill>
			<Bg c="#2C3E50" />
			<svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
				<line x1={120} y1={1060} x2={960} y2={1060} stroke="#F4F1EA" strokeWidth={6} />
				<rect x={220} y={1060 - 820 * a} width={240} height={820 * a} fill={PALETTE.red} {...O} strokeWidth={5} />
				<rect x={620} y={1060 - 70 * b} width={240} height={70 * b} fill="#2E7D32" {...O} strokeWidth={5} />
				<text x={340} y={1120} textAnchor="middle" fontFamily={CAPS} fontSize={40} fill="#F4F1EA">BUONI CHE</text>
				<text x={340} y={1165} textAnchor="middle" fontFamily={CAPS} fontSize={40} fill="#F4F1EA">SERVIREBBERO</text>
				<text x={740} y={1120} textAnchor="middle" fontFamily={CAPS} fontSize={40} fill="#F4F1EA" opacity={b}>BUONI CHE</text>
				<text x={740} y={1165} textAnchor="middle" fontFamily={CAPS} fontSize={40} fill="#F4F1EA" opacity={b}>ESISTONO</text>
			</svg>
		</AbsoluteFill>
	);
};

const ShipV: React.FC<P> = ({f, len}) => {
	const t = clamp(f / len);
	const x = lerp(860, 220, t);
	return (
		<AbsoluteFill>
			<AbsoluteFill style={{background: 'linear-gradient(180deg, #C9D8E0 0%, #C9D8E0 52%, #2C5A7A 52%, #1E3A55 100%)'}} />
			<svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
				<text x={900} y={880} textAnchor="middle" fontFamily={CAPS} fontSize={56} fill="#1E3A55">USA</text>
				<text x={170} y={880} textAnchor="middle" fontFamily={CAPS} fontSize={56} fill="#1E3A55">ITALIA</text>
				<g transform={`translate(${x},${1000 + Math.sin(f / 6) * 6}) scale(-1,1)`}>
					<path d="M -170 0 L 170 0 L 130 70 L -140 70 Z" fill="#2B2B2B" {...O} strokeWidth={5} />
					<rect x={-100} y={-70} width={190} height={70} fill="#F4F1EA" {...O} strokeWidth={5} />
					<rect x={-40} y={-150} width={50} height={80} fill={PALETTE.red} {...O} strokeWidth={5} />
					{[0, 1, 2].map((k) => (
						<circle key={k} cx={-10 + k * 26} cy={-180 - ((f * 2 + k * 30) % 90)} r={18 + ((f * 2 + k * 30) % 90) / 8} fill="#D8D8D8" opacity={0.7 - ((f * 2 + k * 30) % 90) / 140} />
					))}
				</g>
				{[0, 1, 2, 3, 4].map((k) => (
					<path key={k} d={`M ${((k * 260 + f * 3) % 1300) - 150} ${1110 + k * 40} q 40 -16 80 0 t 80 0`} stroke="#9FC3DA" strokeWidth={6} fill="none" />
				))}
			</svg>
		</AbsoluteFill>
	);
};

Object.assign(VTPL, {coupon: CouponV, arb: ArbV, pyramid: PyramidV, bars: BarsV, ship: ShipV});
