import { dataStructures } from '$lib/data-structures/registry';
import { SITE_URL, SUPPORTED_LOCALES } from '$lib/seo/config';
import { sortingAlgorithms } from '$lib/sorting-algorithms/registry';

export const prerender = true;

/**
 * Logical, locale-independent paths (the part that follows `/{lang}`). Each one
 * is emitted once per supported locale with `hreflang` alternates linking the
 * translations together, following Google's sitemap localization guidelines.
 */
function getLogicalPaths(): string[] {
	const paths = ['', '/about'];

	for (const ds of dataStructures) {
		paths.push(`/data-structures/${ds.id}`);
	}

	for (const algorithm of sortingAlgorithms) {
		paths.push(`/sorting-algorithms/${algorithm.id}`);
		paths.push(`/sorting-algorithms/${algorithm.id}/detail`);
	}

	paths.push('/sorting-algorithms/searching');
	paths.push('/sorting-algorithms/comparison');

	return paths;
}

const localizedUrl = (locale: string, path: string) => `${SITE_URL}/${locale}${path}`;

export function GET() {
	const lastmod = new Date().toISOString().split('T')[0];

	const urls = getLogicalPaths()
		.flatMap(path =>
			SUPPORTED_LOCALES.map(locale => {
				const alternates = SUPPORTED_LOCALES.map(
					alt => `\t\t<xhtml:link rel="alternate" hreflang="${alt}" href="${localizedUrl(alt, path)}" />`,
				)
					.concat(`\t\t<xhtml:link rel="alternate" hreflang="x-default" href="${localizedUrl('en', path)}" />`)
					.join('\n');

				return [
					'\t<url>',
					`\t\t<loc>${localizedUrl(locale, path)}</loc>`,
					alternates,
					`\t\t<lastmod>${lastmod}</lastmod>`,
					`\t\t<changefreq>monthly</changefreq>`,
					`\t\t<priority>${path === '' ? '1.0' : '0.7'}</priority>`,
					'\t</url>',
				].join('\n');
			}),
		)
		.join('\n');

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;

	return new Response(xml, {
		headers: {
			'Content-Type': 'application/xml',
			'Cache-Control': 'max-age=0, s-maxage=3600',
		},
	});
}
