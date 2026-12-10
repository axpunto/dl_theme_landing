import './Features.css';
import { SiAngular, SiIonic } from 'react-icons/si';
import { TfiCheckBox } from 'react-icons/tfi';
import { FaPlus } from 'react-icons/fa';
import { hero, highlights, whatsInside } from '../content';

const Features = () => (
	<>
		<p className="dl-eyebrow">{hero.stack}</p>
		<h1 id="dl-hero-title" className="dl-hero-title">{hero.title}</h1>
		<p className="dl-hero-lead">{hero.lead}</p>

		<div className="dl-built-with">
			<span>Built with</span>
			<SiIonic size={25} color="rgb(70 82 255)" aria-label="Ionic" role="img" />
			<FaPlus size={12} aria-hidden="true" />
			<SiAngular size={25} color="rgb(255 90 90)" aria-label="Angular" role="img" />
		</div>

		<ul className="dl-highlights">
			{highlights.map((item) => (
				<li key={item.title}>
					<h2><span aria-hidden="true">{item.icon}</span> {item.title}</h2>
					<p>{item.description}</p>
				</li>
			))}
		</ul>

		<h2 className="dl-inside-title"><span aria-hidden="true">📦</span> What&rsquo;s inside</h2>
		<ul className="dl-inside-list">
			{whatsInside.map((item) => (
				<li key={item}>
					<TfiCheckBox className="dl-check-icon" aria-hidden="true" />
					{item}
				</li>
			))}
		</ul>
	</>
);

export default Features;
