import timings from './timings.json';

export const FPS = 30;
export const TOTAL = (timings as any).totalFrames as number;
export const LOUD: number[] = (timings as any).loudness;
export type Line = {id: number; text: string; start: number; end: number; startFrame: number; endFrame: number; words: {w: string; s: number; e: number}[]};
export const LINES: Line[] = (timings as any).lines;

export const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const easeOut = (t: number) => 1 - Math.pow(1 - clamp(t), 3);
export const easeIn = (t: number) => Math.pow(clamp(t), 3);
export const easeInOut = (t: number) => {
	const x = clamp(t);
	return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};
export const prog = (f: number, a: number, b: number) => clamp((f - a) / (b - a));

// frame at which a given word of a line is spoken (absolute)
export const wordFrame = (lineId: number, wordIdx: number) => Math.round(LINES[lineId].words[wordIdx].s * FPS);

// Seeded RNG
export const rng = (seed: number) => {
	let s = seed >>> 0;
	return () => {
		s = (s * 1664525 + 1013904223) >>> 0;
		return s / 4294967296;
	};
};

// Blink: about every 3.2 s, never on frame 0, 3 frames long.
export const isBlinking = (frame: number, seed: number) => {
	if (frame <= 2) return false;
	const period = 96 + (seed % 17);
	const ph = (frame + seed * 31) % period;
	return ph < 3;
};

// Lip sync: pick a mouth shape from loudness bands, hold 3 frames, never the same twice running.
const SHAPES = ['closed', 'smallO', 'tallO', 'wide', 'smile'] as const;
export type MouthShape = (typeof SHAPES)[number];
// Lip-sync v2: driven by Whisper word timings + letters (vowel shapes), gated by loudness.
const WORDS = LINES.flatMap((l) => l.words);
const vowelShape = (ch: string): MouthShape => {
	const c = ch.toLowerCase();
	if ('aàá'.includes(c)) return 'wide';
	if ('oòóuù'.includes(c)) return 'tallO';
	if ('eèéiì'.includes(c)) return 'smile';
	if ('mbp'.includes(c)) return 'closed';
	return 'smallO';
};
export const mouthAt = (absFrame: number, from: number, to: number): MouthShape | undefined => {
	if (absFrame < from || absFrame > to) return undefined;
	const t = absFrame / FPS;
	const w = WORDS.find((x) => t >= x.s - 0.02 && t <= x.e);
	if (!w) return 'closed';
	if ((LOUD[absFrame] ?? 0) < 0.12) return 'closed';
	const letters = w.w.replace(/[^\p{L}]/gu, '');
	if (!letters) return 'smallO';
	const k = Math.max(0, Math.min(letters.length - 1, Math.floor(((t - w.s) / Math.max(0.05, w.e - w.s)) * letters.length)));
	// look ahead to the nearest vowel so consonant clusters don't flicker
	for (let d = 0; d < 3 && k + d < letters.length; d++) {
		const sh = vowelShape(letters[k + d]);
		if (sh !== 'smallO' || d === 2) return sh;
	}
	return 'smallO';
};

// v6 acting helpers
const EMPH = /\d|miliard|milion|mila|tutto|falsa|falso|non|mai|star/i;
// true while a strong word (numbers, "miliardi", negations…) is being spoken (+ a short hold)
export const emphAt = (absFrame: number): boolean => {
	const t = absFrame / FPS;
	const w = WORDS.find((x) => t >= x.s - 0.05 && t <= x.e + 0.35);
	return !!w && EMPH.test(w.w);
};
// a small nod (degrees) at each word start of someone else's line
export const nodAt = (absFrame: number): number => {
	const t = absFrame / FPS;
	const w = WORDS.find((x) => t >= x.s && t <= x.s + 0.4);
	if (!w) return 0;
	const k = (t - w.s) / 0.4;
	return Math.sin(k * Math.PI) * 4;
};
