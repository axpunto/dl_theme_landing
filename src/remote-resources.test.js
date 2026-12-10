import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';

// The landing loads almost nothing from third-party domains (no Google Fonts, no CDNs),
// like the theme's `check:urls`. Only these hosts may appear in the source.
const ALLOWED_HOSTS = new Set([
	'ionic-dl-theme.vercel.app', // embedded live demo
	'www.youtube-nocookie.com', // background video, YouTube privacy-enhanced mode
	'dl-theme-landing.vercel.app', // canonical and Open Graph URL of this site
	'www.w3.org', // SVG namespace
]);

const root = resolve(__dirname, '..');

const listFiles = (dir) =>
	readdirSync(dir).flatMap((name) => {
		const path = join(dir, name);
		if (statSync(path).isDirectory()) return listFiles(path);
		return /\.(jsx?|css|svg|html)$/.test(name) && !/\.test\./.test(name) ? [path] : [];
	});

const files = [...listFiles(join(root, 'src')), ...listFiles(join(root, 'public')), join(root, 'index.html')];

describe('remote resources', () => {
	it.each(files.map((file) => [file.replace(`${root}/`, ''), file]))('%s only references allowed hosts', (_, file) => {
		const hosts = [...readFileSync(file, 'utf8').matchAll(/https?:\/\/([^/"'\s)`]+)/g)].map((m) => m[1]);
		expect(hosts.filter((host) => !ALLOWED_HOSTS.has(host))).toEqual([]);
	});

	const config = JSON.parse(readFileSync(join(root, 'vercel.json'), 'utf8'));

	it('vercel.json allows only the demo and the background video in frame-src', () => {
		const csp = config.headers
			.flatMap((rule) => rule.headers)
			.find((header) => header.key === 'Content-Security-Policy').value;
		const frameSrc = csp.match(/frame-src ([^;]+)/)[1].split(' ');
		expect(frameSrc.sort()).toEqual(['https://ionic-dl-theme.vercel.app', 'https://www.youtube-nocookie.com']);
	});

	it('vercel.json serves the license page from the SPA', () => {
		expect(config.rewrites).toContainEqual({ source: '/license', destination: '/index.html' });
	});
});
