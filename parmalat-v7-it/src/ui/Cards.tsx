import React from 'react';
import {AbsoluteFill} from 'remotion';
import {clamp, easeOut, prog} from '../lib';
import {PALETTE} from '../rig/outfits';
import {CAPS, HAND} from './Fonts';

// Black text card: pure black, one line of white handwriting typed on at ~19 chars/s.
export const BlackCard: React.FC<{text: string; f: number; startTyping?: number; cps?: number}> = ({text, f, startTyping = 0, cps = 19}) => {
	const n = Math.max(0, Math.floor(((f - startTyping) / 30) * cps));
	const shown = text.slice(0, Math.min(text.length, n));
	return (
		<AbsoluteFill style={{background: '#000', alignItems: 'center', justifyContent: 'center'}}>
			<div style={{fontFamily: HAND, fontWeight: 700, fontSize: Math.min(118, 1750 / (text.length * 0.46)), color: '#fff', whiteSpace: 'nowrap', position: 'relative'}}>
				<span style={{visibility: 'hidden'}}>{text}</span>
				<span style={{position: 'absolute', left: 0, top: 0}}>{shown}</span>
			</div>
		</AbsoluteFill>
	);
};

// Silent chapter card, shown complete.
export const ChapterCard: React.FC<{text: string}> = ({text}) => (
	<AbsoluteFill style={{background: '#000', alignItems: 'center', justifyContent: 'center'}}>
		<div style={{fontFamily: HAND, fontWeight: 700, fontSize: 96, color: '#F4F1EA'}}>{text}</div>
		<div style={{width: 160, height: 5, background: PALETTE.accent, marginTop: 18, borderRadius: 3}} />
	</AbsoluteFill>
);

// Title over the live scene: cream brushed caps, lines arriving ~0.33 s apart, one line in accent.
export const TitleOverlay: React.FC<{f: number; lines: {t: string; accent?: boolean}[]}> = ({f, lines}) => (
	<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', flexDirection: 'column', background: 'radial-gradient(ellipse at center, rgba(0,0,0,0.45), rgba(0,0,0,0) 70%)'}}>
		{lines.map((l, i) => {
			const t = easeOut(prog(f, i * 10, i * 10 + 6));
			return (
				<div
					key={i}
					style={{
						fontFamily: CAPS,
						fontSize: l.accent ? 150 : 110,
						lineHeight: 1.05,
						color: l.accent ? PALETTE.accent : '#F4EBD4',
						opacity: t > 0 ? 1 : 0,
						transform: `translateY(${(1 - t) * -40}px)`,
						textShadow: '0 6px 0 rgba(0,0,0,0.55)',
						letterSpacing: 2,
					}}
				>
					{l.t}
				</div>
			);
		})}
	</AbsoluteFill>
);

// Location/date/name caption: handwritten, bottom-left, with soft shadow (reference style).
export const CornerStrip: React.FC<{f: number; text: string; corner?: 'tl' | 'tr'; hold?: number}> = ({f, text, hold = 70}) => {
	if (f < 0 || f > hold + 30) return null;
	const n = Math.floor(clamp(f / 14) * text.length);
	const out = f > hold + 20 ? 1 - (f - hold - 20) / 10 : 1;
	return (
		<div style={{position: 'absolute', left: 64, bottom: 150, opacity: out, fontFamily: HAND, fontWeight: 700, fontSize: 52, color: '#FFFFFF', textShadow: '0 3px 8px rgba(0,0,0,0.65), 0 0 2px rgba(0,0,0,0.9)', whiteSpace: 'nowrap'}}>{titleCase(text.slice(0, n))}</div>
	);
};
const titleCase = (t: string) => (t === t.toUpperCase() ? t.toLowerCase().replace(/(^|[\s·(])([a-zà-ù])/g, (_, a, b) => a + b.toUpperCase()) : t);

// Date/place caption (was a swinging yellow tag): handwritten, bottom-left, just above the strip.
const MONTHS = new Set(['GEN', 'FEB', 'MAR', 'APR', 'MAG', 'GIU', 'LUG', 'AGO', 'SET', 'OTT', 'NOV', 'DIC']);
// v7: dates become a tear-off calendar page (top band + big number); other tags stay handwritten.
const parseDate = (t: string): [string, string] | null => {
	const w = t.trim().split(/\s+/);
	if (w.length === 1 && /^\d{4}$/.test(w[0])) return ['ANNO', w[0]];
	if (w.length === 2 && MONTHS.has(w[0]) && /^\d{4}$/.test(w[1])) return [w[0], w[1]];
	if (w.length === 3 && /^\d{1,2}$/.test(w[0]) && MONTHS.has(w[1])) return [w[1] + ' ' + w[2], w[0]];
	return null;
};
export const StampTag: React.FC<{f: number; text: string; x?: number}> = ({f, text}) => {
	if (f < 0) return null;
	const d = parseDate(text);
	if (d) {
		const k = easeOut(clamp(f / 8));
		const tear = clamp((f - 2) / 14);
		const big = d[1].length > 2 ? 78 : 112;
		const page = (top: string, num: string) => (
			<>
				<div style={{height: 50, background: '#C33631', color: '#fff', fontFamily: CAPS, fontSize: 30, display: 'flex', alignItems: 'center', justifyContent: 'center', borderBottom: '3px solid #1A1A1A', letterSpacing: 2}}>{top}</div>
				<div style={{height: 150, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: CAPS, fontSize: big, color: '#1A1A1A'}}>{num}</div>
			</>
		);
		const box: React.CSSProperties = {position: 'absolute', inset: 0, background: '#F7F3EA', border: '4px solid #1A1A1A', borderRadius: 10, overflow: 'hidden'};
		return (
			<div style={{position: 'absolute', right: 70, bottom: 80, width: 210, height: 200, transform: `translateY(${(1 - k) * 60}px) rotate(${(1 - k) * -6 - 3}deg)`, opacity: k, filter: 'drop-shadow(0 6px 10px rgba(0,0,0,0.45))'}}>
				<div style={box}>{page(d[0], d[1])}</div>
				{tear < 1 && (
					<div style={{...box, transformOrigin: '10% 0%', transform: `translate(${tear * 160}px, ${tear * tear * 420}px) rotate(${tear * 38}deg)`, opacity: 1 - tear}}>{page('', '')}</div>
				)}
				{[30, 75, 120, 165].map((x) => <div key={x} style={{position: 'absolute', top: -10, left: x, width: 12, height: 22, borderRadius: 6, background: '#444', border: '2px solid #111'}} />)}
			</div>
		);
	}
	const n = Math.floor(clamp(f / 12) * text.length);
	return (
		<div style={{position: 'absolute', left: 64, bottom: 90, fontFamily: HAND, fontWeight: 700, fontSize: 44, color: '#FFF3D6', textShadow: '0 3px 8px rgba(0,0,0,0.65), 0 0 2px rgba(0,0,0,0.9)', whiteSpace: 'nowrap', opacity: clamp(f / 6)}}>{titleCase(text.slice(0, n))}</div>
	);
};

// Vignette: clear to 45% of half-diagonal, reaching `corner` black at the corners.
export const Vignette: React.FC<{corner?: number}> = ({corner = 0.35}) => (
	<AbsoluteFill style={{background: `radial-gradient(ellipse 110% 110% at center, rgba(0,0,0,0) 45%, rgba(0,0,0,${corner}) 100%)`, pointerEvents: 'none'}} />
);

// Location grade, applied over characters too.
export const Grade: React.FC<{color: string; opacity?: number; mode?: 'multiply' | 'soft-light' | 'overlay' | 'color'}> = ({color, opacity = 0.35, mode = 'multiply'}) => (
	<AbsoluteFill style={{background: color, opacity, mixBlendMode: mode, pointerEvents: 'none'}} />
);

// Counter value: covers 60% of value in first third, holds.
export const countValue = (f: number, len: number, from: number, to: number) => {
	const t = clamp(f / len);
	const e = t < 1 / 3 ? (t * 3) * 0.6 : 0.6 + 0.4 * (1 - Math.pow(1 - (t - 1 / 3) * 1.5, 2));
	return from + (to - from) * clamp(e);
};
