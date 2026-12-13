import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Fonts} from '../ui/Fonts';
import {BEATS_PML} from './BeatsPml';
import {TEMPLATES2} from './Tpl2';
import {CornerStrip, StampTag} from '../ui/Cards';
import {EndCTA, SubscribePop16} from '../v2/V3Parts';
import {NeonTitle, StoryTag} from '../v2/V4Parts';
import {NightGrade, Rays, Silhouettes} from '../v2/V5Parts';
import {clamp, easeInOut, easeOut, lerp} from '../lib';

export const EXCERPT_END = 3699;
export const EXCERPT_TOTAL = EXCERPT_END + 75;
export const POP_AT = 2650;
const FLAT = new Set(['card', 'chapter']);
const SELF_CAPTION = new Set(['scene']);

const Host: React.FC<{i: number}> = ({i}) => {
	const f = useCurrentFrame();
	const b = BEATS_PML[i];
	const C = TEMPLATES2[b.tpl];
	const len = b.to - b.at;
	const p: any = b.p ?? {};
	const flat = FLAT.has(b.tpl);
	let sc = flat ? 1 : lerp(1.06, 1, easeOut(f / 9));
	let blur = !flat && f < 4 ? (4 - f) * 3 : 0;
	let tx = 0;
	let clip: string | undefined;
	if (p.trans === 'whip') {
		tx = lerp(700, 0, easeOut(f / 8));
		blur = f < 8 ? (8 - f) * 3 : 0;
	}
	if (p.trans === 'iris') {
		const r = lerp(0, 1400, easeOut(clamp(f / 14)));
		clip = `circle(${r}px at 50% 50%)`;
	}
	const op = flat ? Math.min(clamp(f / 10), clamp((len - f) / 10)) : 1;
	// pan: camera slides from the previous place to this one (no cut)
	const PAN = 18;
	const prev = BEATS_PML[i - 1];
	const panning = p.trans === 'pan' && prev && f < PAN;
	const pk = panning ? easeInOut(f / PAN) : 1;
	if (panning) {
		tx = lerp(1920, 0, pk);
		sc = 1;
		blur = Math.sin(pk * Math.PI) * 6;
	}
	const P = prev ? TEMPLATES2[prev.tpl] : null;
	return (
		<AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
			{panning && P && (
				<AbsoluteFill style={{transform: `translateX(${lerp(0, -1920, pk)}px)`, filter: `blur(${blur}px) saturate(1.28) contrast(1.07)`}}>
					<P f={prev.to - prev.at + f} len={prev.to - prev.at} abs={prev.to + f} p={prev.p ?? {}} />
				</AbsoluteFill>
			)}
			<AbsoluteFill style={{transform: `translateX(${tx}px) scale(${sc})`, filter: `${blur ? `blur(${blur}px) ` : ''}saturate(1.28) contrast(1.09) brightness(0.91)`, opacity: op, clipPath: clip}}>
				<C f={f} len={len} abs={b.at + f} p={p} />
				{p.mood === 'night' && <NightGrade lights={p.lights} o={p.nightO} />}
				{p.rays && <Rays x={p.rays} f={f} />}
				{p.fg && <Silhouettes items={p.fg.map(([x, s]: [number, number]) => [x + lerp(0, -40, f / len), s])} />}
			</AbsoluteFill>
			{p.bloom && (
				<AbsoluteFill style={{transform: `translateX(${tx}px) scale(${sc})`, filter: `blur(22px) brightness(1.5) contrast(1.6) saturate(1.2)`, mixBlendMode: 'screen', opacity: p.bloom, clipPath: clip, pointerEvents: 'none'}}>
					<C f={f} len={len} abs={b.at + f} p={p} />
					<AbsoluteFill style={{background: '#000', opacity: 0.55, mixBlendMode: 'multiply'}} />
				</AbsoluteFill>
			)}
			{!SELF_CAPTION.has(b.tpl) && p.stamp && <StampTag f={f - 3} text={p.stamp} />}
			{!SELF_CAPTION.has(b.tpl) && p.strip && <CornerStrip f={f - 10} text={p.strip} hold={60} />}
			{b.tpl === 'carton3d' && p.title && <NeonTitle f={f} lines={p.titleLines} />}
		</AbsoluteFill>
	);
};

const Overlay: React.FC = () => {
	const abs = useCurrentFrame();
	const i = BEATS_PML.findIndex((x) => abs >= x.at && abs < x.to);
	const b = BEATS_PML[i];
	let tag: string | undefined;
	let since = 0;
	for (let k = 0; k <= i; k++) {
		const t = (BEATS_PML[k].p as any)?.storyTag;
		if (t !== undefined && t !== tag) {
			tag = t;
			since = BEATS_PML[k].at;
		}
	}
	const hide = !b || FLAT.has(b.tpl) || ['board16', 'carton3d', 'tagCarton'].includes(b.tpl) || tag === undefined || abs >= EXCERPT_END;
	return (
		<>
			{!hide && <StoryTag text={tag!} label="IL BUCO" since={abs - since} opacity={1} />}
			<SubscribePop16 f={abs - POP_AT} len={80} />
			<EndCTA f={abs - EXCERPT_END} />
		</>
	);
};

export const VideoPml: React.FC<{muted?: boolean}> = ({muted}) => (
	<AbsoluteFill style={{background: '#000'}}>
		<Fonts />
		{BEATS_PML.filter((b) => b.at < EXCERPT_TOTAL).map((b) => (
			<Sequence key={b.id} from={b.at} durationInFrames={Math.max(1, Math.min(b.to, EXCERPT_TOTAL) - b.at)}>
				<Host i={BEATS_PML.indexOf(b)} />
			</Sequence>
		))}
		<Overlay />
		{!muted && <Audio src={staticFile('vo.wav')} />}
	</AbsoluteFill>
);
