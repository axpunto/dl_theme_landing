import { navigate } from '../router';

const isPlainLeftClick = (event) =>
	event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;

/** Same-site link that changes page without a reload; external hrefs behave as normal links. */
const Link = ({ href, onClick, children, ...props }) => {
	const handleClick = (event) => {
		onClick?.(event);
		if (event.defaultPrevented || !href.startsWith('/') || !isPlainLeftClick(event)) return;
		event.preventDefault();
		navigate(href);
	};

	return (
		<a href={href} onClick={handleClick} {...props}>
			{children}
		</a>
	);
};

export default Link;
