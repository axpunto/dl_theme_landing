import disrupthemeLogo from '../assets/disruptheme-logo.svg';
import { site, legal } from '../content';
import Link from './Link';

const Footer = () => {
	const year = new Date().getFullYear();
	const links = [
		{ label: 'License', href: legal.licenseUrl },
		{ label: 'Terms of sale', href: legal.termsUrl },
		{ label: 'Refund policy', href: legal.refundUrl },
		{ label: 'Privacy', href: legal.privacyUrl },
		{ label: 'Contact', href: legal.contactEmail && `mailto:${legal.contactEmail}` },
	].filter((link) => link.href);

	return (
		<footer className="dl-footer">
			<div className="dl-footer-author">
				<span>A theme by</span>
				<img src={disrupthemeLogo} alt={site.author} width="122" height="24" />
			</div>
			<p className="dl-footer-legal">
				&copy; {site.copyrightStartYear}&ndash;{year} {site.author}. {site.name} is sold under a{' '}
				{legal.licenseName}: {legal.licenseSummary}.
			</p>
			<nav aria-label="Legal">
				<ul className="dl-footer-links">
					{links.map((link) => (
						<li key={link.label}>
							<Link href={link.href}>{link.label}</Link>
						</li>
					))}
				</ul>
			</nav>
		</footer>
	);
};

export default Footer;
