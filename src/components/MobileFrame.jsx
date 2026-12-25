import './MobileFrame.css';
import { demo } from '../content';
import { useEffect, useState } from 'react';
import { useMediaQuery } from '../useMediaQuery';

/** iPhone status bar drawn above the demo: clock, Dynamic Island, signal, Wi-Fi and battery. */
const StatusBar = ({ scheme }) => (
	<div
		className={`dl-phone-status${scheme.dark ? ' dl-phone-status-dark' : ''}`}
		style={scheme.toolbarColor ? { backgroundColor: scheme.toolbarColor } : undefined}
		aria-hidden="true"
	>
		<span className="dl-phone-time">9:41</span>
		<span className="dl-phone-island" />
		<span className="dl-phone-status-icons">
			<svg viewBox="0 0 18 12" width="18" height="12">
				<rect x="0" y="8" width="3" height="4" rx="1" />
				<rect x="5" y="5.5" width="3" height="6.5" rx="1" />
				<rect x="10" y="3" width="3" height="9" rx="1" />
				<rect x="15" y="0" width="3" height="12" rx="1" />
			</svg>
			<svg viewBox="0 0 16 12" width="16" height="12">
				<path d="M8 2.2c2.5 0 4.8 1 6.5 2.6l1.2-1.3A11 11 0 0 0 8 .4 11 11 0 0 0 .3 3.5l1.2 1.3A9.3 9.3 0 0 1 8 2.2Zm0 3.6c1.5 0 2.9.6 4 1.6l1.2-1.3A7.4 7.4 0 0 0 8 4a7.4 7.4 0 0 0-5.2 2.1L4 7.4a5.6 5.6 0 0 1 4-1.6Zm0 3.6c.6 0 1.1.2 1.5.6L8 11.6 6.5 10c.4-.4.9-.6 1.5-.6Z" />
			</svg>
			<svg viewBox="0 0 27 12" width="27" height="12">
				<rect x="0.5" y="0.5" width="23" height="11" rx="3" fill="none" stroke="currentColor" opacity="0.4" />
				<rect x="2" y="2" width="20" height="8" rx="1.8" />
				<path d="M25 4v4a2 2 0 0 0 0-4Z" opacity="0.4" />
			</svg>
		</span>
	</div>
);

/*
 * The demo always lays out at the size of a real iPhone 15 (393 x 852 CSS px), so its texts never
 * get squeezed. The whole phone is then scaled to fit the window height, between 80 % and 100 %.
 */
const PHONE_WIDTH = 393 + 2 * 12;
const PHONE_HEIGHT = 852 + 2 * 12;
const MIN_SCALE = 0.8;
const phoneScale = () => {
	const fit = (window.innerHeight * 0.92) / PHONE_HEIGHT;
	return Math.min(1, Math.max(MIN_SCALE, fit));
};

const DEMO_ORIGIN = new URL(demo.url).origin;
const COLOR_VALUE = /^#[0-9a-f]{3,8}$|^rgba?\([\d\s.,%]+\)$/i;

/**
 * The demo app posts `{ type: 'dl-color-scheme', dark, toolbarColor }` to this page whenever its
 * light/dark mode changes (DL Theme's DlColorSchemeService), so the drawn status bar can match it.
 * Only messages from the demo's origin with a plain color value are used.
 */
const useDemoColorScheme = () => {
	const [scheme, setScheme] = useState({ dark: false, toolbarColor: null });
	useEffect(() => {
		const onMessage = (event) => {
			const data = event.data;
			if (event.origin !== DEMO_ORIGIN || data?.type !== 'dl-color-scheme') return;
			const toolbarColor = typeof data.toolbarColor === 'string' && COLOR_VALUE.test(data.toolbarColor.trim())
				? data.toolbarColor.trim()
				: null;
			setScheme({ dark: data.dark === true, toolbarColor });
		};
		window.addEventListener('message', onMessage);
		return () => window.removeEventListener('message', onMessage);
	}, []);
	return scheme;
};

const usePhoneScale = () => {
	const [scale, setScale] = useState(phoneScale);
	useEffect(() => {
		const update = () => setScale(phoneScale());
		window.addEventListener('resize', update);
		return () => window.removeEventListener('resize', update);
	}, []);
	return scale;
};

// Same breakpoint as the single-column layout in App.css.
const MOBILE_QUERY = '(max-width: 800px)';

/**
 * The live demo. Larger screens embed the app in a phone frame. Phones get a swipeable row of
 * screen captures and a link that opens the demo in a new tab: inside a small frame the app is
 * cramped, and on a desktop a full tab would stretch it, so that link only shows on phones.
 */
const MobileFrame = () => {
	const mobile = useMediaQuery(MOBILE_QUERY);
	const scale = usePhoneScale();
	const scheme = useDemoColorScheme();

	if (!mobile) {
		return (
			<div className="dl-demo">
				<div
					className="dl-phone-fit"
					style={{ '--dl-phone-scale': scale, width: PHONE_WIDTH * scale, height: PHONE_HEIGHT * scale }}
				>
					<div className="dl-phone">
						<span className="dl-phone-button dl-phone-button-action" aria-hidden="true" />
						<span className="dl-phone-button dl-phone-button-volume-up" aria-hidden="true" />
						<span className="dl-phone-button dl-phone-button-volume-down" aria-hidden="true" />
						<span className="dl-phone-button dl-phone-button-power" aria-hidden="true" />
						<div className="dl-phone-display">
							<StatusBar scheme={scheme} />
							<iframe
								title={demo.title}
								src={demo.url}
								className="dl-phone-screen"
								loading="lazy"
								referrerPolicy="strict-origin-when-cross-origin"
							/>
							<span className="dl-phone-home-indicator" aria-hidden="true" />
						</div>
					</div>
				</div>
			</div>
		);
	}

	return (
		<div className="dl-demo">
			<ul className="dl-screens" aria-label={demo.screensLabel} tabIndex={0}>
				{demo.screens.map((screen) => (
					<li key={screen.src} className="dl-screen">
						<figure>
							<img src={screen.src} alt={screen.alt} width="600" height="1301" loading="lazy" decoding="async" />
							<figcaption>{screen.caption}</figcaption>
						</figure>
					</li>
				))}
			</ul>
			<p className="dl-screens-hint">{demo.screensHint}</p>
			<p className="dl-screens-hint">{demo.screensNote}</p>
			<a className="dl-demo-link" href={demo.url} target="_blank" rel="noopener noreferrer">
				{demo.openLabel}
			</a>
		</div>
	);
};

export default MobileFrame;
