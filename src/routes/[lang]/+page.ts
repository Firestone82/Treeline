import { defaultLocale, isLocale, translate } from '$lib/i18n';

import type { PageLoad } from './$types';

export const load: PageLoad = ({ params }) => {
	const locale = isLocale(params.lang) ? params.lang : defaultLocale;

	return {
		metaTitle: translate(locale, 'seo.titleDefault'),
		metaDescription: translate(locale, 'seo.description'),
	};
};
