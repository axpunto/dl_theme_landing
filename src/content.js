/*
 * Single source of truth for the landing copy.
 *
 * Every claim here must be true for the DL Theme release that is on sale.
 * Before each theme release, compare this file with the theme's README.md
 * (Technology Stack and Features) and update both together.
 *
 * Values set to `null` are pending business decisions: the UI hides or
 * disables what depends on them until they are filled in.
 */

export const site = {
	name: 'DL Theme',
	sloganStart: 'Fancy &',
	sloganAccent: 'Simple',
	author: 'DisrupTheme',
	authorHandle: '@axpunto',
	copyrightStartYear: 2023,
};

export const hero = {
	stack: 'Ionic 9 + Angular 22 + Capacitor',
	title: 'Ecommerce mobile app UI kit',
	lead: 'Seven polished screens for a store app, ready to brand. UI only, with no backend: plug in your own logic or API.',
};

export const highlights = [
	{
		icon: '🧩',
		title: 'UI only, bring your own API',
		description: 'No backend and no business logic. Components render demo data, so you connect the services you already have.',
	},
	{
		icon: '⚡',
		title: 'Up and running in minutes',
		description: 'npm install and npm start. No accounts, keys or servers needed to run the app.',
	},
	{
		icon: '🎨',
		title: 'Brand it from one place',
		description: 'Brand name, texts, currency and features in one provideDlTheme() call, colors in --dl-* design tokens and the demo content in one data file.',
	},
];

export const whatsInside = [
	'7 screens: home, cart, checkout, stores, orders, services and profile',
	'Home with marketing slider, banners, categories, product carousel, product detail and search',
	'Cart and checkout with quantity counters, the order as a clear list and calculated totals (demo data)',
	'Light and dark mode, with a toggle in the header',
	'WCAG AA color contrast in both modes',
	'Installable web app (PWA) with a service worker',
	'Standalone Angular components with signals, all with the dl- prefix',
	'Lazy-loaded routes and a tab bar',
	'Capacitor 8 configured: add the iOS and Android projects with its CLI',
	'Full source code, one license per project',
];

export const purchase = {
	// TODO(author): checkout URL once the payment platform is chosen (CLAUDE.md §1 of the theme).
	url: null,
	// TODO(author): price as it should be shown, for example "$49". Hidden while null.
	price: null,
	label: 'Get a license',
	pendingLabel: 'Licenses coming soon',
};

export const legal = {
	// In-site page that renders src/legal/dl-theme-license.txt (a copy of the theme's LICENSE).
	// If you change this path, update the rewrite in vercel.json too.
	licenseUrl: '/license',
	licenseName: 'Single Project License',
	licenseSummary: 'one license per app',
	licensePageTitle: 'License',
	licenseNote: 'A copy of this license ships in the LICENSE file of every DL Theme package.',
	backLabel: 'Back to home',
	// TODO(author): fill in when the pages or the support channel exist. Links stay hidden while null.
	termsUrl: null,
	refundUrl: null,
	privacyUrl: null,
	contactEmail: null,
};

export const demo = {
	// Pin this to a stable demo URL after the theme's R1 release (v2.0.0).
	// If you change the host, update frame-src in vercel.json too.
	url: import.meta.env.VITE_DEMO_URL || 'https://ionic-dl-theme.vercel.app/tabs/tab1',
	title: 'DL Theme live demo',
	openLabel: 'Open the live demo in a new tab',
	// Phones get these captures instead of the embedded demo (it is cramped inside a small frame),
	// plus the link above. Captured on an iPhone 15 simulator; files in public/screens.
	screensLabel: 'Screens of the DL Theme app',
	screensHint: 'Swipe to see more screens',
	screens: [
		{ src: '/screens/home.webp', caption: 'Home', alt: 'Home screen with the welcome title, search, a promo slider and the bottom tab bar' },
		{ src: '/screens/product.webp', caption: 'Product detail', alt: 'Product detail sheet with price, rating, photo gallery, shipping info and a quantity counter next to Buy it now' },
		{ src: '/screens/cart.webp', caption: 'Cart', alt: 'Cart with two products, quantity counters, the total and a Checkout button' },
		{ src: '/screens/checkout.webp', caption: 'Checkout', alt: 'Checkout with the delivery address, shipping, the order as a list and a Submit order button' },
		{ src: '/screens/orders.webp', caption: 'Orders', alt: 'Purchases screen with a search field, promo cards and the order history' },
		{ src: '/screens/services.webp', caption: 'Services', alt: 'Services screen with a green promo card listing member benefits' },
		{ src: '/screens/dark.webp', caption: 'Dark mode', alt: 'Home screen in dark mode' },
	],
};

export const backgroundVideo = {
	// Time-lapse of how DL Theme was designed and built, played muted behind the hero.
	// Embedded in YouTube's privacy-enhanced mode: the host is allowed in frame-src (vercel.json).
	youtubeId: '_mjDw234Zwo',
	title: 'DL Theme design and development time-lapse',
	pauseLabel: 'Pause background video',
	playLabel: 'Play background video',
};
