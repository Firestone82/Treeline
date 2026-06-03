// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	namespace App {
		// interface Error {}
		// interface Locals {}
		interface PageData {
			pageTitle?: string;
			/** Full `<title>` override; takes precedence over `pageTitle`. */
			metaTitle?: string;
			/** Meta description for the current page. */
			metaDescription?: string;
			/** Comma separated meta keywords for the current page. */
			metaKeywords?: string;
		}
		// interface PageState {}
		// interface Platform {}
	}
}

export {};
