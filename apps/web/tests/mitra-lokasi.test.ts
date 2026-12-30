import { afterEach, describe, expect, test } from 'bun:test';
import { INITIAL_MITRA } from '../src/lib/features/admin/mitra-lokasi/constants.ts';
import {
	hitungBoundingBoxLingkaran,
	parseRentangRadius
} from '../src/lib/features/admin/mitra-lokasi/utils/geofence.ts';
import {
	createMitraFormValues,
	formatRadius,
	hitungRingkasanMitra,
	parseMitraForm
} from '../src/lib/features/admin/mitra-lokasi/utils/mitra.ts';
import { bulatkanKoordinat } from '../src/lib/features/admin/mitra-lokasi/peta/koordinat.ts';
import {
	buatTileUrlPeta,
	cariAlamatMapTiler,
	parseHasilGeocodingMapTiler
} from '../src/lib/features/admin/mitra-lokasi/peta/maptiler.ts';

const fetchAsli = globalThis.fetch;

afterEach(() => {
	globalThis.fetch = fetchAsli;
});

describe('radius mitra lokasi', () => {
	test('menerima rentang bulat positif termasuk min sama dengan max', () => {
		expect(parseRentangRadius('75', '150')).toEqual({ min: 75, max: 150 });
		expect(parseRentangRadius('100', '100')).toEqual({ min: 100, max: 100 });
	});

	test('menolak nilai kosong, nol, pecahan, dan maksimum lebih kecil dari minimum', () => {
		expect(parseRentangRadius('', '150')).toBeNull();
		expect(parseRentangRadius('75', '')).toBeNull();
		expect(parseRentangRadius('0', '150')).toBeNull();
		expect(parseRentangRadius('75.5', '150')).toBeNull();
		expect(parseRentangRadius('150', '75')).toBeNull();
		expect(parseRentangRadius('abc', '150')).toBeNull();
	});

	test('memformat rentang radius untuk tabel, kartu, dan cetak', () => {
		expect(formatRadius(75, 150)).toBe('Min 75 m · Maks 150 m');
	});

	test('data dummy memiliki pasangan radius yang valid', () => {
		for (const mitra of INITIAL_MITRA) {
			expect(Number.isInteger(mitra.radiusMinMeter)).toBe(true);
			expect(Number.isInteger(mitra.radiusMaxMeter)).toBe(true);
			expect(mitra.radiusMinMeter).toBeGreaterThanOrEqual(1);
			expect(mitra.radiusMaxMeter).toBeGreaterThanOrEqual(mitra.radiusMinMeter);
		}
	});
});

describe('ringkasan mitra lokasi', () => {
	test('menghitung total dan status kontrak dari seluruh data dummy', () => {
		expect(hitungRingkasanMitra(INITIAL_MITRA, '2026-12-24')).toEqual({
			totalMitra: 8,
			kontrakAktif: 5,
			kontrakNonAktif: 3
		});
	});

	test('daftar kosong menghasilkan nol untuk semua indikator', () => {
		expect(hitungRingkasanMitra([], '2026-12-24')).toEqual({
			totalMitra: 0,
			kontrakAktif: 0,
			kontrakNonAktif: 0
		});
	});

	test('perubahan tanggal batas memindahkan status tanpa mengubah total', () => {
		const mitra = INITIAL_MITRA[0];

		expect(hitungRingkasanMitra([mitra], '2026-06-30')).toEqual({
			totalMitra: 1,
			kontrakAktif: 0,
			kontrakNonAktif: 1
		});
		expect(hitungRingkasanMitra([mitra], '2026-07-01')).toEqual({
			totalMitra: 1,
			kontrakAktif: 1,
			kontrakNonAktif: 0
		});
		expect(hitungRingkasanMitra([mitra], '2028-06-30')).toEqual({
			totalMitra: 1,
			kontrakAktif: 1,
			kontrakNonAktif: 0
		});
		expect(hitungRingkasanMitra([mitra], '2028-07-01')).toEqual({
			totalMitra: 1,
			kontrakAktif: 0,
			kontrakNonAktif: 1
		});
	});

	test('total selalu sama dengan jumlah kontrak aktif dan non-aktif', () => {
		for (const tanggal of ['2025-01-01', '2026-12-24', '2027-03-01', '2030-01-01']) {
			const hasil = hitungRingkasanMitra(INITIAL_MITRA, tanggal);
			expect(hasil.totalMitra).toBe(INITIAL_MITRA.length);
			expect(hasil.kontrakAktif + hasil.kontrakNonAktif).toBe(hasil.totalMitra);
		}
	});
});

describe('bounding box dari pusat dan radius maksimum', () => {
	test('simetris di sekitar koordinat pusat', () => {
		const pusat = { latitude: -5.1477, longitude: 119.4327 };
		const bbox = hitungBoundingBoxLingkaran(pusat, 150);

		expect(bbox.maxLat).toBeGreaterThan(pusat.latitude);
		expect(bbox.minLat).toBeLessThan(pusat.latitude);
		expect(bbox.maxLng).toBeGreaterThan(pusat.longitude);
		expect(bbox.minLng).toBeLessThan(pusat.longitude);
		expect((bbox.maxLat - pusat.latitude).toFixed(9)).toBe(
			(pusat.latitude - bbox.minLat).toFixed(9)
		);
		expect((bbox.maxLng - pusat.longitude).toFixed(9)).toBe(
			(pusat.longitude - bbox.minLng).toFixed(9)
		);
	});

	test('selisih lintang sekitar radius dibagi radius bumi dan bujur menyesuaikan lintang', () => {
		const pusat = { latitude: 0, longitude: 0 };
		const radius = 1000;
		const bbox = hitungBoundingBoxLingkaran(pusat, radius);
		const derajatYangDiharapkan = (radius / 6_371_008.8) * (180 / Math.PI);

		expect(bbox.maxLat).toBeCloseTo(derajatYangDiharapkan, 10);
		expect(bbox.maxLng).toBeCloseTo(derajatYangDiharapkan, 10);
	});

	test('membatasi lintang pada kutub dan menormalkan bujur', () => {
		const bboxKutub = hitungBoundingBoxLingkaran({ latitude: 89.9999, longitude: 179.9999 }, 1000);
		expect(bboxKutub.maxLat).toBeLessThanOrEqual(90);
		expect(bboxKutub.minLng).toBeGreaterThanOrEqual(-180);
		expect(bboxKutub.maxLng).toBeLessThanOrEqual(180);
	});
});

describe('validasi form mitra', () => {
	const validValues = {
		nama: 'PT Contoh',
		alamat: 'Jl. Contoh No. 1, Makassar',
		programKeahlian: 'Teknik Komputer dan Jaringan' as const,
		koordinat: { latitude: -5.1477, longitude: 119.4327 },
		radiusMinMeter: '75',
		radiusMaxMeter: '150',
		kontrakMulai: '2026-01-01',
		kontrakBerakhir: '2027-12-31'
	};

	test('menerima data lengkap', () => {
		const result = parseMitraForm(validValues);
		expect(result.errors).toEqual({});
		expect(result.data).toEqual({
			nama: 'PT Contoh',
			alamat: 'Jl. Contoh No. 1, Makassar',
			programKeahlian: 'Teknik Komputer dan Jaringan',
			koordinat: { latitude: -5.1477, longitude: 119.4327 },
			radiusMinMeter: 75,
			radiusMaxMeter: 150,
			kontrak: { mulai: '2026-01-01', berakhir: '2027-12-31' }
		});
	});

	test('menolak radius maksimum lebih kecil dari minimum', () => {
		const result = parseMitraForm({ ...validValues, radiusMinMeter: '150', radiusMaxMeter: '75' });
		expect(result.data).toBeNull();
		expect(result.errors.radiusMaxMeter).toBe(
			'Radius maksimum harus lebih besar dari atau sama dengan radius minimum.'
		);
	});

	test('menolak lokasi yang belum dipilih', () => {
		const result = parseMitraForm({ ...validValues, koordinat: null });
		expect(result.data).toBeNull();
		expect(result.errors.koordinat).toBe('Pilih lokasi di peta terlebih dahulu.');
	});

	test('form baru dimulai tanpa koordinat dan radius', () => {
		expect(createMitraFormValues(null)).toMatchObject({
			koordinat: null,
			radiusMinMeter: '',
			radiusMaxMeter: ''
		});
	});
});

describe('layer tile MapTiler', () => {
	test('membuat URL tile hybrid dan satelit dengan API key ter-encode', () => {
		expect(buatTileUrlPeta('hybrid', 'rahasia')).toBe(
			'https://api.maptiler.com/maps/hybrid/256/{z}/{x}/{y}.jpg?key=rahasia'
		);
		expect(buatTileUrlPeta('satellite', 'a b&c')).toBe(
			'https://api.maptiler.com/maps/satellite/256/{z}/{x}/{y}.jpg?key=a%20b%26c'
		);
	});
});

describe('Forward Geocoding MapTiler', () => {
	test('mem-parsing fitur GeoJSON, melewati koordinat tidak valid, dan memakai label cadangan', () => {
		const hasil = parseHasilGeocodingMapTiler({
			features: [
				{ place_name: 'Tanpa koordinat' },
				{ id: 'poi.invalid', place_name: 'Koordinat invalid', center: [NaN, -5] },
				{
					text: 'Pantai Losari',
					address: 'Makassar',
					center: [119.411, -5.143]
				},
				{ place_name: 'Tanpa id', geometry: { coordinates: [119.4327, -5.1477] } }
			]
		});

		expect(hasil).toEqual([
			{
				id: '2--5.143-119.411',
				label: 'Pantai Losari, Makassar',
				latitude: -5.143,
				longitude: 119.411
			},
			{
				id: '3--5.1477-119.4327',
				label: 'Tanpa id',
				latitude: -5.1477,
				longitude: 119.4327
			}
		]);
	});
	test('mengirim parameter pencarian dan mem-parsing koordinat GeoJSON', async () => {
		let capturedUrl: URL | undefined;
		globalThis.fetch = (async (input: RequestInfo | URL) => {
			capturedUrl = new URL(String(input));
			return new Response(
				JSON.stringify({
					features: [
						{
							id: 'poi.1',
							place_name: 'Universitas Hasanuddin, Makassar',
							center: [119.4877, -5.1167]
						},
						{
							id: 'poi.2',
							text: 'Pantai Losari',
							address: 'Makassar',
							geometry: { coordinates: [119.411, -5.143] }
						}
					]
				}),
				{ status: 200, headers: { 'content-type': 'application/json' } }
			);
		}) as typeof fetch;

		const hasil = await cariAlamatMapTiler('Jl. Perintis Kemerdekaan', 'rahasia', {
			proximity: { latitude: -5.1477, longitude: 119.4327 }
		});

		expect(capturedUrl?.origin).toBe('https://api.maptiler.com');
		expect(capturedUrl?.pathname).toBe('/geocoding/Jl.%20Perintis%20Kemerdekaan.json');
		expect(capturedUrl?.searchParams.get('key')).toBe('rahasia');
		expect(capturedUrl?.searchParams.get('language')).toBe('id');
		expect(capturedUrl?.searchParams.get('country')).toBe('id');
		expect(capturedUrl?.searchParams.get('limit')).toBe('5');
		expect(capturedUrl?.searchParams.get('autocomplete')).toBe('true');
		expect(capturedUrl?.searchParams.get('proximity')).toBe('119.4327,-5.1477');
		expect(hasil).toEqual([
			{
				id: 'poi.1',
				label: 'Universitas Hasanuddin, Makassar',
				latitude: -5.1167,
				longitude: 119.4877
			},
			{
				id: 'poi.2',
				label: 'Pantai Losari, Makassar',
				latitude: -5.143,
				longitude: 119.411
			}
		]);
	});

	test('melempar error saat layanan mengembalikan status gagal', async () => {
		globalThis.fetch = (async () =>
			new Response('forbidden', { status: 403 })) as typeof fetch;

		await expect(cariAlamatMapTiler('Makassar', 'salah')).rejects.toThrow('403');
	});

	test('membulatkan koordinat ke enam angka desimal', () => {
		expect(bulatkanKoordinat({ latitude: -5.147712345, longitude: 119.432765432 })).toEqual({
			latitude: -5.147712,
			longitude: 119.432765
		});
	});
});
