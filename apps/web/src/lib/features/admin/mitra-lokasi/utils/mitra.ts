import {
	PROGRAM_KEAHLIAN,
	SEMUA_PROGRAM,
	type ProgramKeahlian
} from '../constants.ts';
import type {
	FilterProgram,
	MitraFormErrors,
	MitraFormResult,
	MitraFormValues,
	MitraKoordinat,
	MitraLokasi,
	MitraLokasiInput
} from '../types.ts';
import { validasiRentangKontrak } from './kontrak.ts';

export function filterMitra(
	mitraList: readonly MitraLokasi[],
	query: string,
	program: FilterProgram
): MitraLokasi[] {
	const normalizedQuery = query.trim().toLowerCase();

	return mitraList.filter((mitra) => {
		if (program !== SEMUA_PROGRAM && mitra.programKeahlian !== program) {
			return false;
		}

		if (normalizedQuery && !mitra.nama.toLowerCase().includes(normalizedQuery)) {
			return false;
		}

		return true;
	});
}

export function isProgramKeahlian(value: string): value is ProgramKeahlian {
	return (PROGRAM_KEAHLIAN as readonly string[]).includes(value);
}

export function createMitraFormValues(mitra?: MitraLokasi | null): MitraFormValues {
	if (!mitra) {
		return {
			nama: '',
			alamat: '',
			programKeahlian: '',
			latitude: '',
			longitude: '',
			radiusMeter: '',
			kontrakMulai: '',
			kontrakBerakhir: ''
		};
	}

	return {
		nama: mitra.nama,
		alamat: mitra.alamat,
		programKeahlian: mitra.programKeahlian,
		latitude: String(mitra.koordinat.latitude),
		longitude: String(mitra.koordinat.longitude),
		radiusMeter: String(mitra.radiusMeter),
		kontrakMulai: mitra.kontrak.mulai,
		kontrakBerakhir: mitra.kontrak.berakhir
	};
}

function parseAngka(value: string): number | null {
	const trimmed = value.trim();
	if (!trimmed) return null;

	const parsed = Number(trimmed);
	return Number.isFinite(parsed) ? parsed : null;
}

export function parseMitraForm(values: MitraFormValues): MitraFormResult {
	const errors: MitraFormErrors = {};

	const nama = values.nama.trim();
	if (!nama) {
		errors.nama = 'Nama lokasi wajib diisi.';
	}

	const alamat = values.alamat.trim();
	if (!alamat) {
		errors.alamat = 'Alamat wajib diisi.';
	}

	const programValue = values.programKeahlian;
	const programValid = isProgramKeahlian(programValue);
	if (!programValid) {
		errors.programKeahlian = 'Pilih program keahlian yang valid.';
	}

	const latitude = parseAngka(values.latitude);
	if (values.latitude.trim() === '') {
		errors.latitude = 'Latitude wajib diisi.';
	} else if (latitude === null) {
		errors.latitude = 'Latitude harus berupa angka.';
	} else if (latitude < -90 || latitude > 90) {
		errors.latitude = 'Latitude harus berada di antara -90 dan 90.';
	}

	const longitude = parseAngka(values.longitude);
	if (values.longitude.trim() === '') {
		errors.longitude = 'Longitude wajib diisi.';
	} else if (longitude === null) {
		errors.longitude = 'Longitude harus berupa angka.';
	} else if (longitude < -180 || longitude > 180) {
		errors.longitude = 'Longitude harus berada di antara -180 dan 180.';
	}

	const radius = parseAngka(values.radiusMeter);
	if (values.radiusMeter.trim() === '') {
		errors.radiusMeter = 'Jarak radius wajib diisi.';
	} else if (radius === null || !Number.isInteger(radius)) {
		errors.radiusMeter = 'Jarak radius harus berupa angka bulat.';
	} else if (radius < 1) {
		errors.radiusMeter = 'Jarak radius minimal 1 meter.';
	}

	const kontrak = validasiRentangKontrak(values.kontrakMulai, values.kontrakBerakhir);
	if (kontrak.errors.kontrakMulai) errors.kontrakMulai = kontrak.errors.kontrakMulai;
	if (kontrak.errors.kontrakBerakhir) errors.kontrakBerakhir = kontrak.errors.kontrakBerakhir;

	if (
		Object.keys(errors).length > 0 ||
		!programValid ||
		latitude === null ||
		longitude === null ||
		radius === null ||
		!kontrak.data
	) {
		return { data: null, errors };
	}

	const koordinat: MitraKoordinat = { latitude, longitude };
	const data: MitraLokasiInput = {
		nama,
		alamat,
		programKeahlian: programValue,
		koordinat,
		radiusMeter: radius,
		kontrak: kontrak.data
	};

	return { data, errors };
}

export function generateMitraId(): string {
	if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
		return crypto.randomUUID();
	}

	return `mitra-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export function formatKoordinat(koordinat: MitraKoordinat): string {
	return `${koordinat.latitude.toFixed(6)}, ${koordinat.longitude.toFixed(6)}`;
}

export function formatRadius(radiusMeter: number): string {
	return `${radiusMeter} m`;
}
