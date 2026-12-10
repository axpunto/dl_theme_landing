import { site, purchase } from '../content';

const PurchaseButton = () => {
	if (!purchase.url) {
		return (
			<button type="button" className="dl-btn" disabled>
				{purchase.pendingLabel}
			</button>
		);
	}

	return (
		<a className="dl-btn" href={purchase.url}>
			{purchase.label}
			{purchase.price && <span className="dl-btn-price">{purchase.price}</span>}
		</a>
	);
};

const Header = () => (
	<header className="dl-header">
		<div className="dl-brand">
			<p className="dl-brand-name">
				<span className="dl-accent">DL</span> Theme
			</p>
			<p className="dl-brand-slogan">
				{site.sloganStart} <span className="dl-accent">{site.sloganAccent}</span>
			</p>
		</div>
		<PurchaseButton />
	</header>
);

export default Header;
