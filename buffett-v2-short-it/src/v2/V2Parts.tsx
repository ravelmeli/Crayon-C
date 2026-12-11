import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Character} from '../rig/Character';
import {INK, Outfit, PALETTE} from '../rig/outfits';
import {CAPS, HAND} from '../ui/Fonts';
import {clamp, easeOut, lerp, isBlinking} from '../lib';
import {CAST} from '../scenes/Tpl2';
import {VTPL} from '../short/ShortTpl';

// ---------------- channel host ----------------
export const HOST: Outfit = {name: 'Host', skin: '#F0CDAD', skinShade: '#CFA685', hair: 'sidepart', hairColor: '#6A4632', hairHighlight: '#8A6450', glasses: 'round', body: '#7A5A3A', bodyShade: '#5E4430', hem: '#3E2C1E', inner: '#F4F1EA', collar: 'lapel', tie: '#C33631', buttons: true, legs: '#3A3026', shoes: '#111'};
Object.assign(CAST, {HO: HOST});

type P = {f: number; len: number; abs: number; p: any};

// ---------------- 2.5D investigation board ----------------
const Pin: React.FC<{x: number; y: number; c?: string}> = ({x, y, c = PALETTE.red}) => (
	<g>
		<ellipse cx={x + 6} cy={y + 8} rx={12} ry={6} fill="rgba(0,0,0,0.25)" />
		<circle cx={x} cy={y} r={13} fill={c} stroke={INK} strokeWidth={3} />
		<circle cx={x - 4} cy={y - 4} r={4} fill="#fff" opacity={0.7} />
	</g>
);
const Note: React.FC<{x: number; y: number; w: number; h: number; rot: number; bg?: string; children: React.ReactNode; t: number}> = ({x, y, w, h, rot, bg = '#F4ECD8', children, t}) => {
	const s = easeOut(t);
	if (t <= 0) return null;
	return (
		<g transform={`translate(${x},${y}) rotate(${rot}) scale(${lerp(1.25, 1, s)})`} opacity={s}>
			<rect x={-w / 2 + 10} y={-h / 2 + 14} width={w} height={h} fill="rgba(0,0,0,0.28)" />
			<rect x={-w / 2} y={-h / 2} width={w} height={h} fill={bg} stroke="#8A7A5A" strokeWidth={2} />
			{children}
			<Pin x={0} y={-h / 2 + 14} />
		</g>
	);
};

export type BoardItem = {id: string; x: number; y: number; w: number; h: number; rot: number; at: number; kind: 'photo' | 'text' | 'house' | 'rings' | 'title'; text?: string; sub?: string; color?: string};
const String_: React.FC<{a: [number, number]; b: [number, number]; t: number}> = ({a, b, t}) => {
	if (t <= 0) return null;
	const mx = (a[0] + b[0]) / 2;
	const my = Math.max(a[1], b[1]) + 40;
	return <path d={`M ${a[0]} ${a[1]} Q ${mx} ${my} ${lerp(a[0], b[0], easeOut(t))} ${lerp(a[1], b[1], easeOut(t))}`} stroke="#B3221E" strokeWidth={5} fill="none" />;
};

const BoardV: React.FC<P> = ({f, len, abs, p}) => {
	const items: BoardItem[] = p.items;
	const center = items.find((i) => i.kind === 'photo')!;
	// camera: slow pan + push, slight tilt (2.5D)
	const pan = lerp(p.panFrom ?? 0, p.panTo ?? 0, easeOut(f / len));
	const z = lerp(p.zFrom ?? 1, p.zTo ?? 1.08, f / len);
	const blur = f < 5 ? (5 - f) * 2 : 0;
	return (
		<AbsoluteFill style={{background: '#2A1E14', overflow: 'hidden'}}>
			<div style={{position: 'absolute', inset: 0, perspective: 1400, filter: blur ? `blur(${blur}px)` : undefined}}>
				<div style={{position: 'absolute', left: -120, top: 0, width: 1320, height: 1920, transform: `translateX(${pan}px) scale(${z}) rotateY(${p.rotY ?? -7}deg) rotateX(3deg)`, transformOrigin: '50% 40%'}}>
					<svg width={1320} height={1920}>
						<defs>
							<pattern id="cork" width="26" height="26" patternUnits="userSpaceOnUse">
								<rect width="26" height="26" fill="#C9935A" />
								<circle cx="5" cy="7" r="2.2" fill="#A87440" />
								<circle cx="17" cy="15" r="1.8" fill="#B5814B" />
								<circle cx="11" cy="22" r="1.5" fill="#9C6A38" />
							</pattern>
							<radialGradient id="lamp" cx="0.35" cy="0.2" r="0.9">
								<stop offset="0" stopColor="#FFF2C8" stopOpacity="0.55" />
								<stop offset="1" stopColor="#000" stopOpacity="0.35" />
							</radialGradient>
						</defs>
						<rect x={40} y={150} width={1240} height={1300} fill="#6E4726" stroke={INK} strokeWidth={8} />
						<rect x={70} y={180} width={1180} height={1240} fill="url(#cork)" />
						{items.filter((i) => i.kind !== 'photo' && i.kind !== 'title').map((i) => (
							<String_ key={'s' + i.id} a={[center.x, center.y - center.h / 2 + 14]} b={[i.x, i.y - i.h / 2 + 14]} t={clamp((f - i.at - 4) / 10)} />
						))}
						{items.map((i) => {
							const t = clamp((f - i.at) / 8);
							if (i.kind === 'title')
								return (
									<Note key={i.id} {...i} t={t} bg="#F4F1EA">
										<text x={0} y={22} textAnchor="middle" fontFamily={CAPS} fontSize={70} fill={INK}>{i.text}</text>
									</Note>
								);
							if (i.kind === 'photo')
								return (
									<Note key={i.id} {...i} t={t} bg="#F4F1EA">
										<rect x={-i.w / 2 + 20} y={-i.h / 2 + 20} width={i.w - 40} height={i.h - 90} fill="#9FB4C8" />
										<clipPath id={'cp' + i.id}><rect x={-i.w / 2 + 20} y={-i.h / 2 + 20} width={i.w - 40} height={i.h - 90} /></clipPath>
										<g clipPath={`url(#cp${i.id})`}><g transform={`translate(0,${i.h / 2 - 64}) scale(1.05)`}>
											<Character outfit={CAST[i.text ?? 'BF']} expression="happy" x={0} y={150} blink={isBlinking(abs, 7)} shadow={0} />
										</g></g>
										<text x={0} y={i.h / 2 - 24} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={40} fill={INK}>{i.sub}</text>
									</Note>
								);
							if (i.kind === 'house')
								return (
									<Note key={i.id} {...i} t={t}>
										<g transform="translate(0,10) scale(1.1)">
											<path d="M -70 0 L 0 -55 L 70 0 Z" fill="#6E5A44" stroke={INK} strokeWidth={4} />
											<rect x={-55} y={0} width={110} height={70} fill="#E8DCC0" stroke={INK} strokeWidth={4} />
											<rect x={-12} y={25} width={24} height={45} fill="#6E4726" stroke={INK} strokeWidth={3} />
										</g>
										<text x={0} y={i.h / 2 - 18} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={34} fill={INK}>{i.sub}</text>
									</Note>
								);
							if (i.kind === 'rings')
								return (
									<Note key={i.id} {...i} t={t}>
										{[-34, 34].map((x) => (
											<circle key={x} cx={x} cy={0} r={34} fill="none" stroke="#C9A94A" strokeWidth={12} />
										))}
										<text x={0} y={i.h / 2 - 18} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={32} fill={INK}>{i.sub}</text>
									</Note>
								);
							return (
								<Note key={i.id} {...i} t={t} bg={i.color ?? '#F7E58A'}>
									<text x={0} y={8} textAnchor="middle" fontFamily={CAPS} fontSize={i.text && i.text.length > 10 ? 44 : 58} fill={INK}>{i.text}</text>
									{i.sub && <text x={0} y={52} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={30} fill="#5A4A3A">{i.sub}</text>}
								</Note>
							);
						})}
						<rect x={40} y={150} width={1240} height={1300} fill="url(#lamp)" />
					</svg>
				</div>
			</div>
			{/* host in the foreground, blurred edge = depth */}
			<svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
				<g transform={`translate(${lerp(-120, 0, easeOut(f / 10))},0)`}>
					<Character outfit={HOST} x={230} y={1960} scale={2.1} view="3q" expression={p.hostE ?? 'thinking'} pose="pointing" blink={isBlinking(abs, 3)} shadow={0} />
				</g>
			</svg>
			<AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.35) 100%)'}} />
		</AbsoluteFill>
	);
};

// ---------------- snowball metaphor ----------------
const SnowballV: React.FC<P> = ({f, len, p}) => {
	const t = clamp(f / len);
	const year = Math.round(lerp(p.y0 ?? 1965, p.y1 ?? 2026, t));
	const r = lerp(40, 230, Math.pow(t, 1.3));
	const x = lerp(140, 760, t);
	const y = lerp(560, 1260, t) - r;
	return (
		<AbsoluteFill style={{background: 'linear-gradient(180deg, #BFD8EE 0%, #E8F2FA 55%)'}}>
			<svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
				<path d="M -20 520 L 1100 1240 L 1100 1920 L -20 1920 Z" fill="#F4F8FC" stroke={INK} strokeWidth={6} />
				{[0, 1, 2, 3, 4].map((k) => {
					const tx = 180 + k * 200;
					return (
						<g key={k}>
							<line x1={tx} y1={520 + (tx + 20) * 0.643 + 10} x2={tx} y2={520 + (tx + 20) * 0.643 + 50} stroke="#7A8A9A" strokeWidth={5} />
							<text x={tx} y={520 + (tx + 20) * 0.643 + 95} textAnchor="middle" fontFamily={CAPS} fontSize={40} fill="#5A6A7A">{[1965, 1980, 1995, 2010, 2026][k]}</text>
						</g>
					);
				})}
				<path d={`M 120 ${560} Q ${(120 + x) / 2} ${(560 + y + r) / 2 + 20} ${x} ${y + r}`} stroke="#D8E4EE" strokeWidth={r * 0.9} fill="none" strokeLinecap="round" opacity={0.6} />
				<g transform={`translate(${x},${y}) rotate(${t * 900})`}>
					<circle r={r} fill="#FFFFFF" stroke={INK} strokeWidth={8} />
					<path d={`M ${-r * 0.5} ${-r * 0.2} q ${r * 0.3} ${-r * 0.3} ${r * 0.6} 0`} stroke="#B8C8D8" strokeWidth={6} fill="none" />
					<text x={0} y={r * 0.25} textAnchor="middle" fontFamily={CAPS} fontSize={Math.max(30, r * 0.55)} fill="#2E7D32">$</text>
				</g>
			</svg>
			<div style={{position: 'absolute', top: 250, width: 1080, textAlign: 'center', fontFamily: CAPS, fontSize: 90, color: '#1E3A5A'}}>{p.head ?? 'LA PALLA DI NEVE'}</div>
			<div style={{position: 'absolute', top: 360, width: 1080, textAlign: 'center', fontFamily: CAPS, fontSize: 120, color: '#2E7D32'}}>{year}</div>
		</AbsoluteFill>
	);
};

Object.assign(VTPL, {board: BoardV, snowball: SnowballV});

// ---------------- HUD: mechanical year ticker ----------------
const Digit: React.FC<{v: number}> = ({v}) => {
	const base = Math.floor(v);
	const frac = v - base;
	return (
		<div style={{position: 'relative', width: 46, height: 66, overflow: 'hidden', background: 'linear-gradient(180deg,#111 0%,#2A2A2A 50%,#111 100%)', margin: '0 3px', borderRadius: 6, boxShadow: 'inset 0 6px 8px rgba(0,0,0,0.7), inset 0 -6px 8px rgba(0,0,0,0.7)'}}>
			{[0, 1].map((k) => (
				<div key={k} style={{position: 'absolute', left: 0, width: 46, height: 66, top: (k - frac) * 66, textAlign: 'center', fontFamily: CAPS, fontSize: 52, lineHeight: '66px', color: '#F4F1EA'}}>
					{(base + k) % 10}
				</div>
			))}
		</div>
	);
};
export const YearTicker: React.FC<{year: number; label?: string; f: number}> = ({year, label = 'ANNO', f}) => {
	const digits = String(Math.round(year)).padStart(4, '0').split('');
	const frac = year - Math.floor(year);
	return (
		<div style={{position: 'absolute', top: 40, right: 40, transform: 'scale(0.85)', transformOrigin: 'top right', display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px', background: 'linear-gradient(180deg,#F2D27A,#B8902E)', border: `5px solid ${INK}`, borderRadius: 14, boxShadow: '0 10px 0 rgba(0,0,0,0.3)', opacity: clamp(f / 10)}}>
			<div style={{fontFamily: CAPS, fontSize: 30, color: INK, writingMode: 'vertical-rl', transform: 'rotate(180deg)'}}>{label}</div>
			<div style={{display: 'flex'}}>
				{digits.map((d, i) => (
					<Digit key={i} v={i === 3 ? Number(d) + frac : Number(d)} />
				))}
			</div>
		</div>
	);
};

// ---------------- subscribe pop-up ----------------
export const SubscribePop: React.FC<{f: number; len: number}> = ({f, len}) => {
	if (f < 0 || f > len) return null;
	const inT = easeOut(f / 8);
	const outT = f > len - 8 ? (len - f) / 8 : 1;
	const clicked = f > 28;
	return (
		<div style={{position: 'absolute', top: 980, width: 1080, display: 'flex', justifyContent: 'center', opacity: Math.min(inT, outT), transform: `translateY(${(1 - inT) * 60}px)`}}>
			<div style={{display: 'flex', alignItems: 'center', gap: 18, background: '#fff', border: `5px solid ${INK}`, borderRadius: 60, padding: '14px 26px 14px 16px', boxShadow: '0 10px 0 rgba(0,0,0,0.3)'}}>
				<div style={{width: 76, height: 76, borderRadius: 38, background: '#1A1A1A', border: `4px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><svg width={44} height={44} viewBox="0 0 44 44"><path d="M 8 36 L 30 8 L 37 14 L 15 42 L 6 42 Z" fill="#F4F1EA" /><path d="M 6 42 L 8 36 L 15 42 Z" fill="#1A1A1A" stroke="#F4F1EA" strokeWidth={2} /></svg></div>
				<div style={{fontFamily: CAPS, fontSize: 46, color: INK}}>Matita Nera</div>
				<div style={{fontFamily: CAPS, fontSize: 40, color: '#fff', background: clicked ? '#6A6A6A' : '#C33631', borderRadius: 40, padding: '10px 26px', transform: `scale(${f > 24 && f < 30 ? 0.9 : 1})`}}>{clicked ? 'ISCRITTO ✓' : 'ISCRIVITI'}</div>
			</div>
		</div>
	);
};

import {House3D} from './House3D';
Object.assign(VTPL, {house3d: ({p}: P) => <House3D {...p} />});
