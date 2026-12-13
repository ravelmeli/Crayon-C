import React from 'react';
import {Composition} from 'remotion';
import {VideoPml, EXCERPT_TOTAL} from './scenes/VideoPml';

export const RemotionRoot: React.FC = () => (
	<>
		<Composition id="PmlV3" component={VideoPml} durationInFrames={EXCERPT_TOTAL} fps={30} width={1920} height={1080} defaultProps={{muted: true}} />
	</>
);
