import './Features.css';
import { SiAngular, SiIonic } from 'react-icons/si';
import { FiCheck, FiCode, FiSliders, FiZap } from 'react-icons/fi';
import { hero, highlights, whatsInside } from '../content';

// Line icons for the highlights, keyed by `icon` in content.js.
const HIGHLIGHT_ICONS = { api: FiCode, speed: FiZap, brand: FiSliders };

const Features = () => (
	<>
		<p className="dl-eyebrow">{hero.stack}</p>
		<h1 id="dl-hero-title" className="dl-hero-title">{hero.title}</h1>
		<p className="dl-hero-lead">{hero.lead}</p>

		<div className="dl-built-with">
			<span>Built with</span>
			<SiIonic size={20} aria-label="Ionic" role="img" />
			<SiAngular size={20} aria-label="Angular" role="img" />
		</div>

		<ul className="dl-highlights">
			{highlights.map((item) => {
				const Icon = HIGHLIGHT_ICONS[item.icon] ?? FiCheck;
				return (
					<li key={item.title}>
						<span className="dl-highlight-icon" aria-hidden="true">
							<Icon />
						</span>
						<div>
							<h2>{item.title}</h2>
							<p>{item.description}</p>
						</div>
					</li>
				);
			})}
		</ul>

		<h2 className="dl-inside-title">What&rsquo;s inside</h2>
		<ul className="dl-inside-list">
			{whatsInside.map((item) => (
				<li key={item}>
					<FiCheck className="dl-check-icon" aria-hidden="true" />
					{item}
				</li>
			))}
		</ul>
	</>
);

export default Features;
