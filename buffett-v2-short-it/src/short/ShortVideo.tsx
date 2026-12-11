import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Fonts} from '../ui/Fonts';
import {BEATS, TITLE, POP_AT, END_CTA} from './BeatsShort';
import {Captions, SlamV, StampV, TagV, TitleV, VTPL} from './ShortTpl';
import {SubscribePop, YearTicker} from '../v2/V2Parts';
import {clamp, easeOut, lerp} from '../lib';
import {CAPS} from '../ui/Fonts';

const Host: React.FC<{i: number}> = ({i}) => {
	const f = useCurrentFrame();
	const b = BEATS[i];
	const C = VTPL[b.tpl];
	const o = b.o ?? {};
	const isCard = b.tpl === 'card';
	// entry: quick settle zoom + motion blur (whip feel); cards fade in from black
	const sc = isCard ? 1 : lerp(1.07, 1, easeOut(f / 9));
	const blur = !isCard && f < 4 ? (4 - f) * 3 : 0;
	const fade = isCard ? clamp(f / 8) : 1;
	return (
		<AbsoluteFill style={{overflow: 'hidden', background: '#000'}}>
			<AbsoluteFill style={{transform: `scale(${sc})`, filter: blur ? `blur(${blur}px)` : undefined, opacity: fade}}>
				<C f={f} len={b.to - b.at} abs={b.at + f} p={b.p ?? {}} />
			</AbsoluteFill>
			{o.stamp && <StampV f={f - 3} text={o.stamp} />}
			{o.tag && <TagV f={f - (o.tagAt ?? 6)} text={o.tag} sub={o.tagSub} />}
			{o.slam && <SlamV f={f} at={o.slamAt ?? 6} text={o.slam} y={o.slamY ?? 520} color={o.slamColor} />}
			{o.title && <TitleV f={f} hold={84} lines={TITLE} />}
			{isCard && o.cta && f > 20 && (
				<div style={{position: 'absolute', top: 1180, width: 1080, textAlign: 'center', opacity: clamp((f - 20) / 10)}}>
					<span style={{fontFamily: CAPS, fontSize: 52, color: '#fff', background: '#C33631', borderRadius: 40, padding: '12px 34px'}}>{END_CTA}</span>
				</div>
			)}
		</AbsoluteFill>
	);
};

const Overlay: React.FC = () => {
	const abs = useCurrentFrame();
	const i = BEATS.findIndex((x) => abs >= x.at && abs < x.to);
	const b = BEATS[i];
	const hide = !b || b.tpl === 'card';
	// year ticker: rolls from previous beat's year to this one over 18 frames
	let year: number | undefined = b?.o?.year;
	if (b && b.o?.yearRoll) year = lerp(b.o.yearRoll[0], b.o.yearRoll[1], clamp((abs - b.at) / (b.to - b.at)));
	else if (b && year !== undefined) {
		const prev = [...BEATS.slice(0, i)].reverse().find((x) => x.o?.year !== undefined)?.o?.year ?? year;
		year = lerp(prev, year, easeOut(clamp((abs - b.at) / 18)));
	}
	return (
		<>
			<Captions abs={abs} hide={hide} />
			{!hide && year !== undefined && b.tpl !== 'board' && <YearTicker year={year} f={abs - 60} />}
			<SubscribePop f={abs - POP_AT} len={80} />
		</>
	);
};

export const ShortVideo: React.FC<{muted?: boolean}> = ({muted}) => (
	<AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
		<Fonts />
		{BEATS.map((b, i) => (
			<Sequence key={b.id} from={b.at} durationInFrames={Math.max(1, b.to - b.at)}>
				<Host i={i} />
			</Sequence>
		))}
		<Overlay />
		{!muted && <Audio src={staticFile('vo.wav')} />}
	</AbsoluteFill>
);
