import Header from '../components/Header';
import Features from '../components/Features';
import MobileFrame from '../components/MobileFrame';
import BackgroundVideo from '../components/BackgroundVideo';
import Footer from '../components/Footer';

const HomePage = () => (
	<div className="dl-page">
		<div className="dl-top">
			<BackgroundVideo />
			<Header />
			<main className="dl-hero">
				<section className="dl-hero-copy" aria-labelledby="dl-hero-title">
					<Features />
				</section>
				<section className="dl-hero-demo" aria-label="Live demo">
					<MobileFrame />
				</section>
			</main>
		</div>
		<Footer />
	</div>
);

export default HomePage;
