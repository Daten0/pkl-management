import type { MitraBoundingBox, MitraKoordinat } from '../types.ts';

const RADIUS_BUMI_METER = 6_371_008.8;
const RADIAN_PER_DERAJAT = Math.PI / 180;

export type RentangRadius = {
	min: number;
	max: number;
};

function parseBulatPositif(value: string): number | null {
	const trimmed = value.trim();
	if (!trimmed) return null;

	const parsed = Number(trimmed);
	if (!Number.isFinite(parsed) || !Number.isInteger(parsed) || parsed < 1) {
		return null;
	}

	return parsed;
}

export function parseRentangRadius(
	radiusMin: string,
	radiusMax: string
): RentangRadius | null {
	const min = parseBulatPositif(radiusMin);
	const max = parseBulatPositif(radiusMax);
	if (min === null || max === null || max < min) return null;

	return { min, max };
}

function normalisasiLongitude(longitude: number): number {
	if (longitude >= -180 && longitude <= 180) return longitude;

	return ((((longitude + 180) % 360) + 360) % 360) - 180;
}

export function hitungBoundingBoxLingkaran(
	koordinat: MitraKoordinat,
	radiusMeter: number
): MitraBoundingBox {
	const radiusEfektif = Math.max(0, radiusMeter);
	const deltaLat = radiusEfektif / RADIUS_BUMI_METER / RADIAN_PER_DERAJAT;
	const lintangRad = koordinat.latitude * RADIAN_PER_DERAJAT;
	const cosLintang = Math.abs(Math.cos(lintangRad));
	const deltaLng = cosLintang < 1e-6 ? 180 : Math.min(180, deltaLat / cosLintang);

	return {
		minLat: Math.max(-90, koordinat.latitude - deltaLat),
		maxLat: Math.min(90, koordinat.latitude + deltaLat),
		minLng: normalisasiLongitude(koordinat.longitude - deltaLng),
		maxLng: normalisasiLongitude(koordinat.longitude + deltaLng)
	};
}
