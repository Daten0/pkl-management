import type { MitraKoordinat } from '../types.ts';

export function bulatkanKoordinat(koordinat: MitraKoordinat): MitraKoordinat {
	return {
		latitude: Number(koordinat.latitude.toFixed(6)),
		longitude: Number(koordinat.longitude.toFixed(6))
	};
}
