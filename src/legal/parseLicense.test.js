import { parseLicense, withCurrentYear } from './parseLicense';

describe('withCurrentYear', () => {
	it('moves the end year of the copyright to the given year', () => {
		expect(withCurrentYear('Copyright (c) 2023-2026 DisrupTheme.', 2031)).toBe('Copyright (c) 2023-2031 DisrupTheme.');
	});

	it('adds an end year when the copyright has only the start year', () => {
		expect(withCurrentYear('Copyright (c) 2023 DisrupTheme.', 2027)).toBe('Copyright (c) 2023-2027 DisrupTheme.');
	});

	it('shows a single year when the start year is the current one', () => {
		expect(withCurrentYear('Copyright (c) 2027-2026 DisrupTheme.', 2027)).toBe('Copyright (c) 2027 DisrupTheme.');
	});

	it('uses the current calendar year by default', () => {
		const year = new Date().getFullYear();
		expect(withCurrentYear('Copyright (c) 2023-2024 DisrupTheme.')).toBe(`Copyright (c) 2023-${year} DisrupTheme.`);
	});
});

describe('parseLicense', () => {
	it('splits title, copyright line, headings and lists', () => {
		const license = parseLicense('Title\nCopyright (c) 2023\n\nIntro\ntext.\n\n1. GRANT\n\n   a) one;\n\n   b) two.\n\nAfter.');
		expect(license.title).toBe('Title');
		expect(license.meta).toBe('Copyright (c) 2023');
		expect(license.sections).toEqual([
			{ heading: null, content: [{ type: 'paragraph', text: 'Intro text.' }] },
			{
				heading: '1. GRANT',
				content: [
					{ type: 'list', items: ['a) one;', 'b) two.'] },
					{ type: 'paragraph', text: 'After.' },
				],
			},
		]);
	});
});
