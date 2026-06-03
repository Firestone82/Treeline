<script lang="ts">
	import { page } from '$app/state';

	import Footer from '$lib/components/Footer.svelte';
	import Nav from '$lib/components/Nav.svelte';
	import Seo from '$lib/components/Seo.svelte';
	import { setLocaleContext, translate } from '$lib/i18n';
	import { SITE_NAME } from '$lib/seo/config';

	let { data, children } = $props();

	setLocaleContext(data.lang);

	const t = (key: string) => translate(data.lang, key);

	const title = $derived(page.data.metaTitle ?? (page.data.pageTitle ? `${page.data.pageTitle} – ${SITE_NAME}` : t('seo.titleDefault')));
	const description = $derived(page.data.metaDescription ?? t('seo.description'));
	const keywords = $derived(page.data.metaKeywords ?? t('seo.keywords'));
</script>

<Seo
	{title}
	{description}
	{keywords}
	locale={data.lang}
	pathname={page.url.pathname} />

<div class="flex min-h-screen flex-col">
	<Nav />
	<div class="header-spacer"></div>

	<main class="container mx-auto flex flex-1 flex-col gap-3 px-6 py-2 md:gap-6">
		{@render children?.()}
	</main>

	<Footer />
</div>

<style>
	.header-spacer {
		height: 120px;
	}

	@media (max-width: 768px) {
		.header-spacer {
			height: 90px;
		}
	}
</style>
