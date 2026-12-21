import type { PetaConfig } from '#lib/config/public_env.ts';
import type { PetaProvider } from './types.ts';

export async function createPetaProvider(config: PetaConfig): Promise<PetaProvider> {
	switch (config.provider) {
		case 'maptiler': {
			const [{ createLeafletMapController }, { cariAlamatMapTiler }] = await Promise.all([
				import('./leaflet.ts'),
				import('./maptiler.ts')
			]);

			return {
				id: 'maptiler',
				createMap: (callbacks) => createLeafletMapController(config.apiKey, callbacks),
				cariAlamat: (query, opsi) => cariAlamatMapTiler(query, config.apiKey, opsi)
			};
		}
		case 'google':
			throw new Error('Provider peta Google belum diimplementasikan.');
	}
}
