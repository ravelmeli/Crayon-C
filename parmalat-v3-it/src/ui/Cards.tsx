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
export const StampTag: React.FC<{f: number; text: string; x?: number}> = ({f, text}) => {
	if (f < 0) return null;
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
