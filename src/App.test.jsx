import { act, createEvent, fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';
import { backgroundVideo, demo, hero, legal, purchase } from './content';

describe('landing page', () => {
	it('has a single h1 with the product title', () => {
		render(<App />);
		const headings = screen.getAllByRole('heading', { level: 1 });
		expect(headings).toHaveLength(1);
		expect(headings[0]).toHaveTextContent(hero.title);
	});

	it('states the real stack: Ionic 9 and Angular 22', () => {
		render(<App />);
		expect(screen.getByText(/Ionic 9 \+ Angular 22/)).toBeInTheDocument();
	});

	it('does not promise features the theme does not have', () => {
		const { container } = render(<App />);
		const text = container.textContent;
		// Not in the theme today (see docs/internal/plan-de-trabajo.md, Anexo A, punto 1).
		// "Standalone" is allowed since the theme's 4.0.0, which dropped NgModules.
		expect(text).not.toMatch(/authentication/i);
		expect(text).not.toMatch(/production[- ]ready/i);
		expect(text).not.toMatch(/Angular 8\b/);
		expect(text).not.toMatch(/starter/i);
	});

	it('lists what the current theme release includes', () => {
		render(<App />);
		expect(screen.getByText(/Light and dark mode/)).toBeInTheDocument();
		expect(screen.getByText(/Installable web app \(PWA\)/)).toBeInTheDocument();
		expect(screen.getByText(/WCAG AA/)).toBeInTheDocument();
		expect(screen.getByText(/Standalone Angular components/)).toBeInTheDocument();
	});

	it('never offers a free "Download"', () => {
		render(<App />);
		expect(screen.queryByRole('button', { name: /download/i })).not.toBeInTheDocument();
		expect(screen.queryByRole('link', { name: /download/i })).not.toBeInTheDocument();
	});

	it('shows a disabled purchase button while there is no checkout URL', () => {
		render(<App />);
		if (purchase.url) {
			expect(screen.getByRole('link', { name: new RegExp(purchase.label, 'i') })).toHaveAttribute('href', purchase.url);
		} else {
			expect(screen.getByRole('button', { name: purchase.pendingLabel })).toBeDisabled();
		}
	});

	it('embeds the live demo on larger screens, without the open-in-a-new-tab link', () => {
		render(<App />);
		const frame = screen.getByTitle(demo.title);
		expect(frame.tagName).toBe('IFRAME');
		expect(frame).toHaveAttribute('src', demo.url);
		expect(screen.queryByRole('link', { name: demo.openLabel })).not.toBeInTheDocument();
		expect(screen.queryByRole('list', { name: demo.screensLabel })).not.toBeInTheDocument();
	});

	describe('demo on phone-sized screens', () => {
		let listeners;
		let mobile;

		beforeEach(() => {
			listeners = [];
			window.matchMedia = vi.fn((query) => ({
				get matches() {
					return query === '(max-width: 800px)' && mobile;
				},
				addEventListener: (_, listener) => listeners.push(listener),
				removeEventListener: () => {},
			}));
		});

		afterEach(() => {
			delete window.matchMedia;
		});

		it('shows the screen captures and a link that opens the demo in a new tab, instead of the iframe', () => {
			mobile = true;
			render(<App />);
			expect(screen.queryByTitle(demo.title)).not.toBeInTheDocument();
			const list = screen.getByRole('list', { name: demo.screensLabel });
			const images = within(list).getAllByRole('img');
			expect(images).toHaveLength(demo.screens.length);
			images.forEach((image, i) => {
				expect(image).toHaveAttribute('src', demo.screens[i].src);
				expect(image).toHaveAccessibleName(demo.screens[i].alt);
			});
			const link = screen.getByRole('link', { name: demo.openLabel });
			expect(link).toHaveAttribute('href', demo.url);
			expect(link).toHaveAttribute('target', '_blank');
			expect(link).toHaveAttribute('rel', expect.stringContaining('noopener'));
		});

		it('switches to the embedded demo when the window grows past phone size', () => {
			mobile = true;
			render(<App />);
			mobile = false;
			act(() => listeners.forEach((listener) => listener({ matches: false })));
			expect(screen.getByTitle(demo.title)).toBeInTheDocument();
			expect(screen.queryByRole('link', { name: demo.openLabel })).not.toBeInTheDocument();
		});
	});

	it('links the product license in the footer and signs as DisrupTheme', () => {
		render(<App />);
		const footer = screen.getByRole('contentinfo');
		expect(within(footer).getByRole('link', { name: 'License' })).toHaveAttribute('href', legal.licenseUrl);
		expect(within(footer).getByAltText('DisrupTheme')).toBeInTheDocument();
		expect(footer).toHaveTextContent(/DisrupTheme/);
	});

	it('does not link to the landing source repository', () => {
		const { container } = render(<App />);
		const hrefs = [...container.querySelectorAll('a')].map((a) => a.getAttribute('href'));
		expect(hrefs.some((href) => /github\.com/.test(href))).toBe(false);
	});

	it('plays the build time-lapse behind the hero, and lets the visitor pause it', () => {
		render(<App />);
		const video = screen.getByTitle(backgroundVideo.title);
		expect(video).toHaveAttribute('src', expect.stringMatching(/^https:\/\/www\.youtube-nocookie\.com\/embed\//));
		expect(video).toHaveAttribute('src', expect.stringContaining('mute=1'));
		expect(video).toHaveAttribute('tabindex', '-1');

		fireEvent.click(screen.getByRole('button', { name: backgroundVideo.pauseLabel }));
		expect(screen.queryByTitle(backgroundVideo.title)).not.toBeInTheDocument();

		fireEvent.click(screen.getByRole('button', { name: backgroundVideo.playLabel }));
		expect(screen.getByTitle(backgroundVideo.title)).toBeInTheDocument();
	});

	describe('background video on phone-sized screens', () => {
		let listeners;
		let mobile;

		beforeEach(() => {
			listeners = [];
			window.matchMedia = vi.fn((query) => ({
				get matches() {
					return query === '(max-width: 800px)' && mobile;
				},
				addEventListener: (_, listener) => listeners.push(listener),
				removeEventListener: () => {},
			}));
		});

		afterEach(() => {
			delete window.matchMedia;
		});

		it('starts paused, and the visitor can still play it', () => {
			mobile = true;
			render(<App />);
			expect(screen.queryByTitle(backgroundVideo.title)).not.toBeInTheDocument();
			fireEvent.click(screen.getByRole('button', { name: backgroundVideo.playLabel }));
			expect(screen.getByTitle(backgroundVideo.title)).toBeInTheDocument();
		});

		it('pauses when a desktop window shrinks to phone size', () => {
			mobile = false;
			render(<App />);
			expect(screen.getByTitle(backgroundVideo.title)).toBeInTheDocument();
			mobile = true;
			act(() => listeners.forEach((listener) => listener({ matches: true })));
			expect(screen.queryByTitle(backgroundVideo.title)).not.toBeInTheDocument();
		});
	});
});

describe('license page', () => {
	const openLicense = () => {
		render(<App />);
		fireEvent.click(within(screen.getByRole('contentinfo')).getByRole('link', { name: 'License' }));
	};

	it('opens inside the landing from the footer link', () => {
		openLicense();
		expect(window.location.pathname).toBe(legal.licenseUrl);
		expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('DL Theme: Single Project License');
		expect(screen.getByRole('heading', { level: 2, name: '1. DEFINITIONS' })).toBeInTheDocument();
		expect(screen.queryByTitle(demo.title)).not.toBeInTheDocument();
		expect(screen.queryByTitle(backgroundVideo.title)).not.toBeInTheDocument();
	});

	it('keeps the copyright up to date and shows the support email', () => {
		openLicense();
		const article = screen.getByRole('article');
		expect(article).toHaveTextContent(`Copyright (c) 2023-${new Date().getFullYear()} DisrupTheme`);
		expect(article).toHaveTextContent('support@disruptheme.com');
		expect(article).not.toHaveTextContent('[CONTACT EMAIL]');
	});

	it('renders when the visitor lands directly on its URL', () => {
		window.history.replaceState(null, '', legal.licenseUrl);
		render(<App />);
		expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Single Project License');
	});

	it('blocks copying, cutting, dragging and the context menu on the text', () => {
		openLicense();
		const doc = screen.getByRole('article');
		for (const create of [createEvent.copy, createEvent.cut, createEvent.contextMenu, createEvent.dragStart]) {
			const event = create(doc);
			fireEvent(doc, event);
			expect(event.defaultPrevented).toBe(true);
		}
	});

	it('goes back to the home page', () => {
		openLicense();
		const [back] = screen.getAllByRole('link', { name: legal.backLabel });
		expect(back).toHaveAttribute('href', '/');
		fireEvent.click(back);
		expect(window.location.pathname).toBe('/');
		expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(hero.title);
	});
});
