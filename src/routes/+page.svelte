<script lang="ts">
	import { onMount } from 'svelte';

	import { goto } from '$app/navigation';

	import type { Locale } from '$lib/i18n';
	import { SITE_URL } from '$lib/seo/config';

	onMount(() => {
		let locale: Locale = 'en';

		const stored = localStorage.getItem('treeline-locale');
		if (stored === 'en' || stored === 'cs') {
			locale = stored;
		} else {
			const browserLang = navigator.language.split('-')[0];
			if (browserLang === 'cs') {
				locale = 'cs';
			}
		}

		goto(`/${locale}`, { replaceState: true });
	});
</script>

<svelte:head>
	<title>Treeline – Interactive Data Structure & Algorithm Visualizer</title>
	<meta
		name="description"
		content="Treeline is a free, interactive visualizer for learning data structures, sorting, and searching algorithms step by step." />
	<link
		rel="canonical"
		href={`${SITE_URL}/en`} />
	<link
		rel="alternate"
		hreflang="en"
		href={`${SITE_URL}/en`} />
	<link
		rel="alternate"
		hreflang="cs"
		href={`${SITE_URL}/cs`} />
	<link
		rel="alternate"
		hreflang="x-default"
		href={`${SITE_URL}/en`} />
	<meta
		http-equiv="refresh"
		content="0; url=/en" />
</svelte:head>

<div class="flex h-64 items-center justify-center">
	<p class="text-gray-500">Redirecting...</p>
</div>
