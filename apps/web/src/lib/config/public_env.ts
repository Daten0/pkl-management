import { PUBLIC_MAPTILER_API_KEY } from '$app/env/public';

export type PetaProviderId = 'maptiler' | 'google';

export type PetaConfig = {
	provider: PetaProviderId;
	apiKey: string;
	configHint: string;
};

export function getPetaConfig(): PetaConfig {
	return {
		provider: 'maptiler',
		apiKey: PUBLIC_MAPTILER_API_KEY.trim(),
		configHint: 'PUBLIC_MAPTILER_API_KEY'
	};
}
