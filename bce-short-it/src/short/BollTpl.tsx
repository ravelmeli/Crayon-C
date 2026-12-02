import React from 'react';
import {AbsoluteFill} from 'remotion';
import {INK, PALETTE} from '../rig/outfits';
import {CAPS, HAND} from '../ui/Fonts';
import {clamp, easeOut, lerp} from '../lib';
import {countValue} from '../ui/Cards';
import {CAST, SETS} from '../scenes/Tpl2';
import {LivingBack, StocksBack} from '../sets/Sets4';
import * as OUT from '../rig/outfits';
import {VTPL} from './ShortTpl';

Object.assign(CAST, {MA: OUT.MARCO, SV: OUT.SAVER, PE: OUT.PENSIONER});

SETS.casa = {
	bg: '#2A3048',
	g: 'night',
	C: ({f, st}) => (
		<LivingBack
			f={f}
			screen={
				<g>
					<text x={0} y={-250} textAnchor="middle" fontFamily={CAPS} fontSize={40} fill="#F2C744">{st?.tv1 ?? 'ISTAT'}</text>
					<text x={0} y={-180} textAnchor="middle" fontFamily={CAPS} fontSize={64} fill="#fff">{st?.tv2 ?? 'ENERGIA +32%'}</text>
				</g>
			}
		/>
	),
};
SETS.gaschart = {bg: '#1E2A38', g: 'night', C: ({f}) => <StocksBack f={f} up label="PREZZO GAS" />};

type P = {f: number; len: number; abs: number; p: any};
const Bg: React.FC<{c: string}> = ({c}) => <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 40%, ${c} 0%, ${c} 35%, #0B0F16 100%)`}} />;

// ---------- the bill: total counts up ----------
const BillV: React.FC<P> = ({f, len, p}) => {
	const v = p.at === undefined ? p.from ?? 100 : f < p.at ? p.from ?? 100 : countValue(f - p.at, 18, p.from ?? 100, p.to ?? 133);
	const d = easeOut(f / 9);
	const hot = p.at !== undefined && f >= p.at;
	return (
		<AbsoluteFill>
			<Bg c="#3A2A2A" />
			<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', paddingBottom: 300}}>
				<div style={{width: 760, background: '#F4F1EA', border: `6px solid ${INK}`, padding: '40px 46px', transform: `rotate(-2deg) translateY(${(1 - d) * 600}px) scale(${lerp(1, 1.06, f / len)})`, boxShadow: '0 16px 0 rgba(0,0,0,0.35)'}}>
					<div style={{fontFamily: CAPS, fontSize: 64, color: INK, borderBottom: `5px solid ${INK}`, paddingBottom: 12}}>BOLLETTA LUCE E GAS</div>
					{['Materia energia', 'Trasporto', 'Oneri di sistema', 'Imposte'].map((t, i) => (
						<div key={i} style={{display: 'flex', justifyContent: 'space-between', fontFamily: HAND, fontWeight: 700, fontSize: 44, color: '#5A4A40', margin: '18px 0'}}>
							<span>{t}</span>
							<span style={{width: 140, height: 14, background: '#B8B0A0', marginTop: 20}} />
						</div>
					))}
					<div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', borderTop: `5px solid ${INK}`, paddingTop: 16, marginTop: 10}}>
						<span style={{fontFamily: CAPS, fontSize: 60, color: INK}}>TOTALE</span>
						<span style={{fontFamily: CAPS, fontSize: 110, color: hot ? PALETTE.red : INK}}>€ {Math.round(v)}</span>
					</div>
				</div>
				{hot && <div style={{fontFamily: CAPS, fontSize: 70, color: '#fff', background: PALETTE.red, border: `6px solid ${INK}`, borderRadius: 16, padding: '10px 26px', marginTop: 40, transform: `rotate(4deg) scale(${lerp(1.5, 1, easeOut((f - p.at) / 6))})`}}>{p.badge ?? '+ UN TERZO'}</div>}
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

// ---------- stylised Strait of Hormuz map ----------
const HormuzV: React.FC<P> = ({f, len, p}) => {
	const lab = (t0: number) => clamp((f - t0) / 6);
	const blocked = p.blockAt !== undefined && f >= p.blockAt;
	const bk = blocked ? easeOut((f - p.blockAt) / 6) : 0;
	// tanker path: from Qatar (bottom-left) up through the strait (right) and out
	const path = (t: number) => {
		const pts = [
			[330, 1060],
			[520, 880],
			[760, 760],
			[900, 700],
			[1010, 820],
		];
		const seg = Math.min(pts.length - 2, Math.floor(t * (pts.length - 1)));
		const lt = t * (pts.length - 1) - seg;
		return [lerp(pts[seg][0], pts[seg + 1][0], lt), lerp(pts[seg][1], pts[seg + 1][1], lt)];
	};
	const tt = p.ship ? (blocked ? Math.min(clamp((f - (p.shipAt ?? 0)) / 70), 0.55) : clamp((f - (p.shipAt ?? 0)) / 70)) : -1;
	const [sx, sy] = tt >= 0 ? path(tt) : [0, 0];
	const z = lerp(1, 1.06, f / len);
	return (
		<AbsoluteFill style={{background: '#2C5A7A'}}>
			<svg width={1080} height={1920} style={{position: 'absolute', inset: 0, transform: `scale(${z})`, transformOrigin: '60% 40%'}}>
				{/* Iran (north / east) */}
				<path d="M -50 200 L 1130 200 L 1130 640 L 1000 660 L 880 640 L 760 600 L 600 560 L 420 520 L 200 480 L -50 470 Z" fill="#C9A06A" stroke={INK} strokeWidth={6} />
				{/* Arabian peninsula + Oman tip */}
				<path d="M -50 900 L 200 880 L 300 960 L 360 900 L 420 960 L 400 1100 L 600 1040 L 800 980 L 920 760 L 960 700 L 1000 760 L 1130 900 L 1130 1950 L -50 1950 Z" fill="#E0C48A" stroke={INK} strokeWidth={6} />
				{/* Qatar peninsula */}
				<path d="M 300 960 L 290 1040 L 330 1100 L 370 1040 L 360 960 Z" fill="#E8D49A" stroke={INK} strokeWidth={5} />
				<text x={540} y={380} textAnchor="middle" fontFamily={CAPS} fontSize={80} fill="#5A3A1A" opacity={lab(p.iranAt ?? 0)}>IRAN</text>
				<text x={420} y={760} textAnchor="middle" fontFamily={CAPS} fontSize={52} fill="#E8F2F8" opacity={lab(p.gulfAt ?? 6)}>GOLFO PERSICO</text>
				<text x={330} y={1180} textAnchor="middle" fontFamily={CAPS} fontSize={54} fill="#5A3A1A" opacity={lab(p.qatarAt ?? 12)}>QATAR</text>
				<g opacity={lab(p.straitAt ?? 10)}>
					<circle cx={930} cy={690} r={70} fill="none" stroke="#F2C744" strokeWidth={8} strokeDasharray="20 12" />
					<text x={780} y={560} textAnchor="middle" fontFamily={CAPS} fontSize={44} fill="#3A2A10">STRETTO DI HORMUZ</text>
				</g>
				{tt >= 0 && (
					<g transform={`translate(${sx},${sy}) rotate(-25) scale(1.6)`}>
						<path d="M -60 0 L 60 0 L 46 26 L -50 26 Z" fill="#E8E2D4" stroke={INK} strokeWidth={4} />
						{[-30, 0, 30].map((x) => (
							<circle key={x} cx={x} cy={-6} r={12} fill="#F4F1EA" stroke={INK} strokeWidth={3} />
						))}
						<text x={0} y={60} textAnchor="middle" fontFamily={CAPS} fontSize={28} fill="#fff" transform="rotate(25)">GNL</text>
					</g>
				)}
				{blocked && (
					<g transform={`translate(930,690) scale(${lerp(1.8, 1, bk)})`}>
						<circle r={78} fill="rgba(195,54,49,0.25)" stroke={PALETTE.red} strokeWidth={12} />
						<path d="M -50 -50 L 50 50 M 50 -50 L -50 50" stroke={PALETTE.red} strokeWidth={18} strokeLinecap="round" />
					</g>
				)}
			</svg>
		</AbsoluteFill>
	);
};

// ---------- one price for everyone ----------
const flags: [string, string[], number, number][] = [
	['ITALIA', ['#2E8B57', '#F4F1EA', '#C33631'], 220, 330],
	['GERMANIA', ['#111', '#C33631', '#F2C744'], 860, 330],
	['FRANCIA', ['#1F3A8A', '#F4F1EA', '#C33631'], 220, 1000],
	['SPAGNA', ['#C33631', '#F2C744', '#C33631'], 860, 1000],
];
const PriceV: React.FC<P> = ({f, p}) => {
	const tag = easeOut(f / 8);
	return (
		<AbsoluteFill>
			<Bg c="#1F3A5A" />
			<svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
				{flags.map(([n, c, x, y], i) => {
					const t = clamp((f - (p.flagsAt ?? 6) - i * 4) / 6);
					const horiz = n === 'GERMANIA' || n === 'SPAGNA';
					return (
						<g key={n} opacity={t}>
							<line x1={x} y1={y + 60} x2={540} y2={680} stroke="#F2C744" strokeWidth={6} strokeDasharray="16 12" />
							<g transform={`translate(${x - 80},${y - 50})`}>
								{c.map((col, k) => (horiz ? <rect key={k} x={0} y={k * 36} width={160} height={36} fill={col} /> : <rect key={k} x={k * 53} y={0} width={54} height={108} fill={col} />))}
								<rect x={0} y={0} width={160} height={108} fill="none" stroke={INK} strokeWidth={5} />
							</g>
							<text x={x} y={y + 100} textAnchor="middle" fontFamily={CAPS} fontSize={38} fill="#F4F1EA">{n}</text>
						</g>
					);
				})}
				<g transform={`translate(540,680) scale(${lerp(0.5, 1.45, tag)}) rotate(-6)`}>
					<path d="M -220 -110 L 160 -110 L 240 0 L 160 110 L -220 110 Z" fill="#F2C744" stroke={INK} strokeWidth={8} />
					<circle cx={170} cy={0} r={16} fill="#1F3A5A" stroke={INK} strokeWidth={5} />
					<text x={-30} y={-22} textAnchor="middle" fontFamily={CAPS} fontSize={50} fill={INK}>PREZZO GAS</text>
					<text x={-30} y={60} textAnchor="middle" fontFamily={CAPS} fontSize={76} fill={PALETTE.red}>UNO SOLO</text>
				</g>
			</svg>
		</AbsoluteFill>
	);
};

// ---------- winter: house, snow, heating on ----------
const WinterV: React.FC<P> = ({f}) => (
	<AbsoluteFill style={{background: 'linear-gradient(180deg, #2A3A5A 0%, #4A5A7A 60%, #E8EEF2 60%)'}}>
		<svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
			{Array.from({length: 40}).map((_, i) => (
				<circle key={i} cx={(i * 137) % 1080} cy={((i * 211 + f * (3 + (i % 3))) % 1250)} r={6 + (i % 3) * 2} fill="#fff" opacity={0.85} />
			))}
			<g transform="translate(540,1150)">
				<rect x={-260} y={-260} width={520} height={300} fill="#C9A06A" stroke={INK} strokeWidth={7} />
				<path d="M -310 -250 L 0 -480 L 310 -250 Z" fill="#7A2E3A" stroke={INK} strokeWidth={7} />
				<path d="M -310 -250 L 0 -480 L 310 -250" fill="none" stroke="#fff" strokeWidth={16} opacity={0.9} />
				<rect x={140} y={-470} width={70} height={140} fill="#7A2E3A" stroke={INK} strokeWidth={6} />
				{[0, 1, 2].map((k) => {
					const ph = ((f + k * 20) % 60) / 60;
					return <circle key={k} cx={175 + ph * 40} cy={-500 - ph * 220} r={26 + ph * 40} fill="#D8D8D8" opacity={0.8 - ph * 0.8} />;
				})}
				<rect x={-200} y={-200} width={130} height={120} fill="#F2C744" stroke={INK} strokeWidth={6} />
				<rect x={70} y={-200} width={130} height={120} fill="#F2C744" stroke={INK} strokeWidth={6} />
				<rect x={-50} y={-120} width={100} height={160} fill="#5A3A22" stroke={INK} strokeWidth={6} />
			</g>
			<g transform="translate(900,560)">
				<rect x={-34} y={-240} width={68} height={300} rx={34} fill="#F4F1EA" stroke={INK} strokeWidth={6} />
				<rect x={-14} y={lerp(20, -200, clamp(f / 40))} width={28} height={lerp(20, 240, clamp(f / 40))} fill={PALETTE.red} />
				<circle cx={0} cy={80} r={56} fill={PALETTE.red} stroke={INK} strokeWidth={6} />
			</g>
			<text x={540} y={1450} textAnchor="middle" fontFamily={CAPS} fontSize={60} fill="#2A3A5A">RISCALDAMENTI ACCESI</text>
		</svg>
	</AbsoluteFill>
);

// ---------- indexed vs fixed offer ----------
const OffersV: React.FC<P> = ({f, p}) => {
	const card = (t0: number, title: string, body: string, color: string, icon: React.ReactNode, y: number) => {
		const t = easeOut((f - t0) / 8);
		if (f < t0) return null;
		return (
			<div style={{position: 'absolute', left: 80, top: y, width: 920, display: 'flex', alignItems: 'center', gap: 30, background: '#F4F1EA', border: `6px solid ${INK}`, borderRadius: 26, padding: '30px 34px', boxSizing: 'border-box', opacity: t, transform: `translateX(${(1 - t) * 300}px)`, boxShadow: '0 12px 0 rgba(0,0,0,0.35)'}}>
				<div style={{width: 170, height: 170, borderRadius: 30, background: color, border: `5px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{icon}</div>
				<div>
					<div style={{fontFamily: CAPS, fontSize: 66, color: INK, lineHeight: 1}}>{title}</div>
					<div style={{fontFamily: HAND, fontWeight: 700, fontSize: 52, color: '#4A3A30', marginTop: 12, lineHeight: 1.1}}>{body}</div>
				</div>
			</div>
		);
	};
	return (
		<AbsoluteFill>
			<Bg c="#2C3E50" />
			{card(p.aAt ?? 0, p.aT ?? 'INDICIZZATA', p.aB ?? 'i rincari arrivano subito', p.aC ?? PALETTE.red, <svg width={120} height={120}><path d="M 60 10 L 110 70 L 78 70 L 78 112 L 42 112 L 42 70 L 10 70 Z" fill="#fff" stroke={INK} strokeWidth={5} /></svg>, 330)}
			{card(p.bAt ?? 30, p.bT ?? 'PREZZO FISSO', p.bB ?? 'protetto fino alla scadenza', p.bC ?? '#2E7D32', <svg width={120} height={130}><path d="M 60 8 L 108 26 L 104 70 Q 96 108 60 124 Q 24 108 16 70 L 12 26 Z" fill="#fff" stroke={INK} strokeWidth={5} /><path d="M 38 66 L 56 84 L 86 50" stroke="#2E7D32" strokeWidth={10} fill="none" strokeLinecap="round" /></svg>, 730)}
		</AbsoluteFill>
	);
};

Object.assign(VTPL, {bill: BillV, hormuz: HormuzV, price: PriceV, winter: WinterV, offers: OffersV});
