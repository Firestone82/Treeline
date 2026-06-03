<script lang="ts">
	import type { Locale } from '$lib/i18n';
	import { DEFAULT_OG_IMAGE, OG_LOCALE, SITE_NAME, SITE_URL, SUPPORTED_LOCALES } from '$lib/seo/config';

	let {
		title,
		description,
		keywords,
		locale,
		pathname,
		image = DEFAULT_OG_IMAGE,
		type = 'website',
	}: {
		title: string;
		description: string;
		keywords: string;
		locale: Locale;
		/** Current pathname, including the base path (e.g. `page.url.pathname`). */
		pathname: string;
		image?: string;
		type?: string;
	} = $props();

	// Strip the leading locale segment so we can rebuild the same page in every
	// other locale for canonical + hreflang alternates. The app is served from
	// the domain root, so absolute URLs are built directly from SITE_URL.
	const pathWithoutLocale = $derived(pathname.replace(/^\/(en|cs)(?=\/|$)/, ''));

	const localeUrl = (loc: Locale) => `${SITE_URL}/${loc}${pathWithoutLocale}`;

	const canonical = $derived(`${SITE_URL}${pathname}`);
	const imageUrl = $derived(image.startsWith('http') ? image : `${SITE_URL}${image}`);

	const jsonLd = $derived(
		JSON.stringify({
			'@context': 'https://schema.org',
			'@type': 'WebApplication',
			name: SITE_NAME,
			url: canonical,
			description,
			inLanguage: locale,
			applicationCategory: 'EducationalApplication',
			operatingSystem: 'Any',
			isAccessibleForFree: true,
			offers: {
				'@type': 'Offer',
				price: '0',
				priceCurrency: 'USD',
			},
		}),
	);
</script>

<svelte:head>
	<title>{title}</title>
	<meta
		name="description"
		content={description} />
	<meta
		name="keywords"
		content={keywords} />
	<meta
		name="robots"
		content="index, follow" />
	<meta
		name="author"
		content={SITE_NAME} />

	<link
		rel="canonical"
		href={canonical} />

	<!-- Localized alternates for international SEO -->
	{#each SUPPORTED_LOCALES as loc}
		<link
			rel="alternate"
			hreflang={loc}
			href={localeUrl(loc)} />
	{/each}
	<link
		rel="alternate"
		hreflang="x-default"
		href={localeUrl('en')} />

	<!-- Open Graph -->
	<meta
		property="og:type"
		content={type} />
	<meta
		property="og:site_name"
		content={SITE_NAME} />
	<meta
		property="og:title"
		content={title} />
	<meta
		property="og:description"
		content={description} />
	<meta
		property="og:url"
		content={canonical} />
	<meta
		property="og:image"
		content={imageUrl} />
	<meta
		property="og:locale"
		content={OG_LOCALE[locale]} />
	{#each SUPPORTED_LOCALES.filter(l => l !== locale) as loc}
		<meta
			property="og:locale:alternate"
			content={OG_LOCALE[loc]} />
	{/each}

	<!-- Twitter Card -->
	<meta
		name="twitter:card"
		content="summary_large_image" />
	<meta
		name="twitter:title"
		content={title} />
	<meta
		name="twitter:description"
		content={description} />
	<meta
		name="twitter:image"
		content={imageUrl} />

	<!-- Structured data -->
	{@html `<script type="application/ld+json">${jsonLd}<\/script>`}
</svelte:head>
