import type { Handle } from '@sveltejs/kit';

import { defaultLocale, isLocale } from '$lib/i18n';
import { HTML_LANG } from '$lib/seo/config';

/**
 * Sets the `<html lang>` attribute based on the locale segment of the URL so
 * that prerendered pages advertise the correct language to crawlers and
 * assistive technology.
 */
export const handle: Handle = async ({ event, resolve }) => {
	const segment = event.url.pathname.split('/').filter(Boolean)[0] ?? '';
	const locale = isLocale(segment) ? segment : defaultLocale;

	return resolve(event, {
		transformPageChunk: ({ html }) => html.replace('%lang%', HTML_LANG[locale]),
	});
};
