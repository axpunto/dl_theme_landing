import { useEffect, useRef } from 'react';
import { FaArrowLeft } from 'react-icons/fa';
import './LicensePage.css';
import licenseText from '../legal/dl-theme-license.txt?raw';
import { parseLicense, withCurrentYear } from '../legal/parseLicense';
import { legal, site } from '../content';
import Link from '../components/Link';
import Header from '../components/Header';
import Footer from '../components/Footer';


// Deterrent only: it stops casual selection, copy, drag and the context menu on the text.
// The text is still in the page source, and every buyer gets it in the LICENSE file.
const block = (event) => event.preventDefault();

const BackButton = () => (
	<Link href="/" className="dl-btn dl-license-back">
		<FaArrowLeft aria-hidden="true" />
		{legal.backLabel}
	</Link>
);

const Content = ({ item }) =>
	item.type === 'list' ? (
		<ul className="dl-license-list">
			{item.items.map((text) => (
				<li key={text}>{text}</li>
			))}
		</ul>
	) : (
		<p>{item.text}</p>
	);

const LicensePage = () => {
	const titleRef = useRef(null);
	// Parsed on render, not at import, so a page left open across New Year still shows the right year.
	const license = parseLicense(withCurrentYear(licenseText));

	useEffect(() => {
		const previousTitle = document.title;
		document.title = `${legal.licensePageTitle} · ${site.name}`;
		titleRef.current?.focus({ preventScroll: true });
		return () => {
			document.title = previousTitle;
		};
	}, []);

	return (
		<div className="dl-page">
			<div className="dl-license-top">
				<Header />
			</div>
			<main className="dl-license">
				<BackButton />
				<article
					className="dl-license-doc"
					onCopy={block}
					onCut={block}
					onContextMenu={block}
					onDragStart={block}
				>
					<h1 ref={titleRef} tabIndex={-1}>
						{license.title}
					</h1>
					{license.meta && <p className="dl-license-meta">{license.meta}</p>}
					{license.sections.map((section, index) => (
						<section key={section.heading ?? `intro-${index}`}>
							{section.heading && <h2>{section.heading}</h2>}
							{section.content.map((item, itemIndex) => (
								<Content key={itemIndex} item={item} />
							))}
						</section>
					))}
				</article>
				<p className="dl-license-note">{legal.licenseNote}</p>
				<BackButton />
			</main>
			<Footer />
		</div>
	);
};

export default LicensePage;
