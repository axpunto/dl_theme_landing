import './MobileFrame.css';
import { demo } from '../content';
import { useMediaQuery } from '../useMediaQuery';

// Same breakpoint as the single-column layout in App.css.
const MOBILE_QUERY = '(max-width: 800px)';

/**
 * The live demo. Larger screens embed the app in a phone frame. Phones get a swipeable row of
 * screen captures and a link that opens the demo in a new tab: inside a small frame the app is
 * cramped, and on a desktop a full tab would stretch it, so that link only shows on phones.
 */
const MobileFrame = () => {
	const mobile = useMediaQuery(MOBILE_QUERY);

	if (!mobile) {
		return (
			<div className="dl-demo">
				<div className="dl-phone">
					<iframe
						title={demo.title}
						src={demo.url}
						className="dl-phone-screen"
						loading="lazy"
						referrerPolicy="strict-origin-when-cross-origin"
					/>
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
			<a className="dl-demo-link" href={demo.url} target="_blank" rel="noopener noreferrer">
				{demo.openLabel}
			</a>
		</div>
	);
};

export default MobileFrame;
