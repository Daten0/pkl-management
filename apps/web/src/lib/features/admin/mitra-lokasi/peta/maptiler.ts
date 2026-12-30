import type { MitraKoordinat } from '../types.ts';
import type { CariAlamatOptions, HasilPencarianAlamat, PetaLayer } from './types.ts';

export const PETA_MAPTILER_MAP_IDS: Record<PetaLayer, string> = {
	hybrid: 'hybrid',
	satellite: 'satellite'
};

export const PETA_ATRIBUSI =
	'&copy; <a href="https://www.maptiler.com/copyright/" target="_blank" rel="noopener noreferrer">MapTiler</a> &copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap contributors</a>';

export function buatTileUrlPeta(layer: PetaLayer, apiKey: string): string {
	const mapId = PETA_MAPTILER_MAP_IDS[layer];
	return `https://api.maptiler.com/maps/${mapId}/256/{z}/{x}/{y}.jpg?key=${encodeURIComponent(apiKey)}`;
}

type FiturGeocoding = {
	id?: string;
	text?: string;
	place_name?: string;
	address?: string;
	center?: [number, number];
	geometry?: { coordinates?: [number, number] };
};

type ResponsGeocoding = {
	features?: FiturGeocoding[];
};

export function parseHasilGeocodingMapTiler(data: ResponsGeocoding): HasilPencarianAlamat[] {
	const hasil: HasilPencarianAlamat[] = [];

	for (const [index, fitur] of (data.features ?? []).entries()) {
		const koordinat = fitur.center ?? fitur.geometry?.coordinates;
		if (!koordinat) continue;

		const [longitude, latitude] = koordinat;
		if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) continue;

		const label =
			fitur.place_name ??
			[fitur.text, fitur.address].filter((bagian): bagian is string => Boolean(bagian)).join(', ');

		hasil.push({
			id: fitur.id ?? `${index}-${latitude}-${longitude}`,
			label: label || 'Lokasi tanpa nama',
			latitude,
			longitude
		});
	}

	return hasil;
}

export async function cariAlamatMapTiler(
	query: string,
	apiKey: string,
	opsi: CariAlamatOptions = {}
): Promise<HasilPencarianAlamat[]> {
	const url = new URL(`https://api.maptiler.com/geocoding/${encodeURIComponent(query)}.json`);
	url.searchParams.set('key', apiKey);
	url.searchParams.set('language', 'id');
	url.searchParams.set('country', 'id');
	url.searchParams.set('limit', '5');
	url.searchParams.set('autocomplete', 'true');

	if (opsi.proximity) {
		url.searchParams.set(
			'proximity',
			`${opsi.proximity.longitude},${opsi.proximity.latitude}`
		);
	}

	const respons = await fetch(url, { signal: opsi.signal });
	if (!respons.ok) {
		throw new Error(`Pencarian alamat gagal (${respons.status}).`);
	}

	const data = (await respons.json()) as ResponsGeocoding;
	return parseHasilGeocodingMapTiler(data);
}
