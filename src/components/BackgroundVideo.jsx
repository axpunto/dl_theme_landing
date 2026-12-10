import { useEffect, useState } from 'react';
import { FaPause, FaPlay } from 'react-icons/fa';
import './BackgroundVideo.css';
import { backgroundVideo } from '../content';

const { youtubeId } = backgroundVideo;

// Privacy-enhanced embed, muted and looped, without controls, related videos or annotations.
const videoUrl =
	`https://www.youtube-nocookie.com/embed/${youtubeId}` +
	`?autoplay=1&mute=1&loop=1&playlist=${youtubeId}` +
	'&controls=0&disablekb=1&fs=0&rel=0&iv_load_policy=3&playsinline=1';

// Same breakpoint as the single-column layout in App.css.
const MOBILE_QUERY = '(max-width: 800px)';
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

const media = (query) => (typeof window.matchMedia === 'function' ? window.matchMedia(query) : null);
const matches = (query) => Boolean(media(query)?.matches);

/**
 * Decorative video behind the hero. It starts paused on phone-sized screens (saves data and
 * battery) and for visitors who ask for reduced motion, and pauses if the screen shrinks to
 * phone size. Anyone can play or stop it (WCAG 2.2.2): pausing removes the player, so nothing
 * keeps loading.
 */
const BackgroundVideo = () => {
	const [playing, setPlaying] = useState(() => !matches(MOBILE_QUERY) && !matches(REDUCED_MOTION_QUERY));

	useEffect(() => {
		const mobile = media(MOBILE_QUERY);
		if (!mobile) return undefined;
		const pauseOnMobile = (event) => {
			if (event.matches) setPlaying(false);
		};
		mobile.addEventListener('change', pauseOnMobile);
		return () => mobile.removeEventListener('change', pauseOnMobile);
	}, []);

	return (
		<>
			<div className="dl-bg-video" aria-hidden="true">
				{playing && (
					<iframe
						className="dl-bg-video-player"
						title={backgroundVideo.title}
						src={videoUrl}
						allow="autoplay; encrypted-media; picture-in-picture"
						referrerPolicy="strict-origin-when-cross-origin"
						tabIndex={-1}
					/>
				)}
			</div>
			<button
				type="button"
				className="dl-bg-video-toggle"
				onClick={() => setPlaying((value) => !value)}
			>
				{playing ? <FaPause aria-hidden="true" /> : <FaPlay aria-hidden="true" />}
				<span>{playing ? backgroundVideo.pauseLabel : backgroundVideo.playLabel}</span>
			</button>
		</>
	);
};

export default BackgroundVideo;
