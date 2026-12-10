/*
 * Turns the plain-text LICENSE of the theme into title, meta line and sections, so the page
 * can render real headings and lists from the same file that ships with the product.
 *
 * Format expected (the theme's LICENSE): first block = title line + copyright line;
 * blocks separated by blank lines; headings like "1. DEFINITIONS"; list items like "a) ...".
 */
const HEADING = /^\d+\.\s+[A-Z][A-Z ]+$/;
const LIST_ITEM = /^[a-z]\)\s/;

// "Copyright (c) 2023-2026" or "Copyright (c) 2023": the end year always follows the calendar.
const COPYRIGHT_YEARS = /(Copyright \(c\) )(\d{4})(?:-\d{4})?/;

/** Replaces the end year of the copyright line with `year`, so it never needs a yearly edit. */
export const withCurrentYear = (text, year = new Date().getFullYear()) =>
	text.replace(COPYRIGHT_YEARS, (_, prefix, start) =>
		Number(start) >= year ? `${prefix}${start}` : `${prefix}${start}-${year}`
	);

const toBlocks = (text) =>
	text
		.replace(/\r\n/g, '\n')
		.split(/\n\s*\n/)
		.map((block) => block.split('\n').map((line) => line.trim()).filter(Boolean))
		.filter((lines) => lines.length > 0);

export const parseLicense = (text) => {
	const [first = [], ...rest] = toBlocks(text);
	const [title = '', ...meta] = first;
	const intro = { heading: null, content: [] };
	const sections = [intro];

	for (const lines of rest) {
		const block = lines.join(' ');
		const current = sections[sections.length - 1];

		if (HEADING.test(block)) {
			sections.push({ heading: block, content: [] });
		} else if (LIST_ITEM.test(block)) {
			const last = current.content[current.content.length - 1];
			if (last?.type === 'list') last.items.push(block);
			else current.content.push({ type: 'list', items: [block] });
		} else {
			current.content.push({ type: 'paragraph', text: block });
		}
	}

	return {
		title,
		meta: meta.join(' '),
		sections: sections.filter((section) => section.heading || section.content.length > 0),
	};
};
