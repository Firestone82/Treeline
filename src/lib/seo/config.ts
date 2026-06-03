import type { Locale } from '$lib/i18n';

/**
 * Canonical production origin (no trailing slash). The app is deployed to
 * GitHub Pages behind the custom domain below, so every absolute URL used for
 * SEO (canonical, hreflang, Open Graph, sitemap) is built from this origin.
 */
export const SITE_URL = 'https://treeline.kkobari.eu';

/** Human readable site / brand name used in titles and Open Graph. */
export const SITE_NAME = 'Treeline';

/** Default social sharing image, resolved against the base path + SITE_URL. */
export const DEFAULT_OG_IMAGE = '/og-image.svg';

/** Locales that have a localized version of every page. */
export const SUPPORTED_LOCALES: Locale[] = ['en', 'cs'];

/** Maps an app locale to a BCP 47 / Open Graph locale tag. */
export const OG_LOCALE: Record<Locale, string> = {
	en: 'en_US',
	cs: 'cs_CZ',
};

/** Maps an app locale to an HTML `lang` attribute value. */
export const HTML_LANG: Record<Locale, string> = {
	en: 'en',
	cs: 'cs',
};
