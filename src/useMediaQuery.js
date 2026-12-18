import { useEffect, useState } from 'react';

const media = (query) => (typeof window.matchMedia === 'function' ? window.matchMedia(query) : null);

/** Whether a CSS media query matches now, updated when it changes. False where matchMedia is missing. */
export const useMediaQuery = (query) => {
	const [matches, setMatches] = useState(() => Boolean(media(query)?.matches));

	useEffect(() => {
		const list = media(query);
		if (!list) return undefined;
		const update = (event) => setMatches(event.matches);
		list.addEventListener('change', update);
		return () => list.removeEventListener('change', update);
	}, [query]);

	return matches;
};
