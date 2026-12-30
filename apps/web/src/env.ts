import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	PUBLIC_MAPTILER_API_KEY: {
		public: true,
		schema: (value) => value?.trim() ?? '',
		description:
			'API key MapTiler untuk tile peta dan Forward Geocoding. Batasi penggunaan berdasarkan domain/referrer di dashboard MapTiler.'
	}
});
