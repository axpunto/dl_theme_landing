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
	copyrightStartYear: 2023,
};

export const hero = {
	stack: 'Ionic 9 + Angular 22 + Capacitor',
	title: 'Ecommerce mobile app UI kit',
	lead: '15 polished screens for a store app, ready to brand. UI only, with no backend, real sign-in or payments: plug in your own logic or API.',
};

export const highlights = [
	{
		icon: 'api',
		title: 'UI only, bring your own API',
		description: 'No backend and no business logic. Components render demo data, so you connect the services you already have.',
	},
	{
		icon: 'speed',
		title: 'Up and running in minutes',
		description: 'npm install and npm start. No accounts, keys or servers needed to run the app.',
	},
	{
		icon: 'brand',
		title: 'Brand it from one place',
		description: 'Brand name, texts, currency and features in one provideDlTheme() call, colors in --dl-* design tokens and the demo content in one data file.',
	},
];

export const whatsInside = [
	'15 screens: home, category, search, favorites, cart, checkout, orders, order details, stores, services, profile, welcome tour, sign in, sign up and password recovery',
	'Home with marketing slider, banners, categories, product carousel and product detail',
	'Category and search results with subcategories, sorting and filters',
	'Cart and checkout with quantity counters and calculated totals (demo data, no payment gateway)',
	'Sign in, sign up and password recovery forms with validation (UI only: connect your own provider)',
	'Light and dark mode',
	'Installable web app (PWA) with a service worker',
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
	// plus the link above. Captured from DL Theme 4.7.0 at iPhone 15 size (393 x 852) in Chrome,
	// with a drawn status bar; files in public/screens, 600 x 1301 px.
	screensLabel: 'Screens of the DL Theme app',
	screensHint: 'Swipe to see more screens',
	screensNote: 'UI only: sign-in, orders and payments are demo screens with sample data.',
	screens: [
		{ src: '/screens/home.webp', caption: 'Home', alt: 'Home screen with the welcome title, search, a promo slider and a tab bar with five tabs' },
		{ src: '/screens/category.webp', caption: 'Category', alt: 'Category page with a banner, subcategory chips, sort and filter controls and a product grid' },
		{ src: '/screens/filters.webp', caption: 'Filters', alt: 'Filter sheet over the category page with a price range, minimum rating, on sale and hide sold out options' },
		{ src: '/screens/search.webp', caption: 'Search results', alt: 'Search results for "watch" with sort and filter controls and a product grid' },
		{ src: '/screens/product.webp', caption: 'Product detail', alt: 'Product detail sheet with price, rating, photo gallery, shipping info and the Add to Cart and Buy it now buttons' },
		{ src: '/screens/favorites.webp', caption: 'Favorites', alt: 'Favorites tab with three saved products and their red hearts' },
		{ src: '/screens/cart.webp', caption: 'Cart', alt: 'Cart with two products, quantity counters, the total and a Checkout button' },
		{ src: '/screens/checkout.webp', caption: 'Checkout (UI only)', alt: 'Checkout with the delivery address, shipping, the order as a list and a Submit order button' },
		{ src: '/screens/orders.webp', caption: 'Orders', alt: 'Purchases screen with a search field, promo cards and the order history' },
		{ src: '/screens/order-details.webp', caption: 'Order details', alt: 'Order details with a delivery timeline, the products, the shipping address and the payment method' },
		{ src: '/screens/welcome.webp', caption: 'Welcome tour', alt: 'First step of the welcome tour, with an illustration, a Skip link and a Next button' },
		{ src: '/screens/sign-in.webp', caption: 'Sign in (UI only)', alt: 'Sign in form with email, password, Google and Apple buttons and a guest option' },
		{ src: '/screens/sign-up.webp', caption: 'Sign up (UI only)', alt: 'Create account form with name, email, password and a terms checkbox' },
		{ src: '/screens/password-recovery.webp', caption: 'Password recovery (UI only)', alt: 'Reset password form with an email field and a Send link button' },
		{ src: '/screens/services.webp', caption: 'Services', alt: 'Services screen with a green promo card listing member benefits' },
		{ src: '/screens/dark.webp', caption: 'Dark mode', alt: 'Home screen in dark mode' },
	],
};
