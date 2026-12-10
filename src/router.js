/*
 * Minimal client-side router: two pages do not justify a routing library.
 * Every path served by the SPA must also be rewritten to /index.html in vercel.json.
 */
import { useSyncExternalStore } from 'react';

const NAVIGATE_EVENT = 'dl:navigate';

const normalize = (path) => (path.length > 1 ? path.replace(/\/+$/, '') : path);

const subscribe = (callback) => {
	window.addEventListener('popstate', callback);
	window.addEventListener(NAVIGATE_EVENT, callback);
	return () => {
		window.removeEventListener('popstate', callback);
		window.removeEventListener(NAVIGATE_EVENT, callback);
	};
};

const getPath = () => normalize(window.location.pathname);

export const usePath = () => useSyncExternalStore(subscribe, getPath, () => '/');

export const navigate = (to) => {
	if (normalize(to) === getPath()) return;
	window.history.pushState(null, '', to);
	window.dispatchEvent(new Event(NAVIGATE_EVENT));
	window.scrollTo(0, 0);
};
