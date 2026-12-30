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
	MitraLokasiInput,
	MitraRingkasan
} from '../types.ts';
import { statusKontrak, validasiRentangKontrak } from './kontrak.ts';

export function hitungRingkasanMitra(
	mitraList: readonly MitraLokasi[],
	hariIni: string
): MitraRingkasan {
	let kontrakAktif = 0;

	for (const mitra of mitraList) {
		if (statusKontrak(mitra.kontrak, hariIni) === 'Aktif') {
			kontrakAktif += 1;
		}
	}

	return {
		totalMitra: mitraList.length,
		kontrakAktif,
		kontrakNonAktif: mitraList.length - kontrakAktif
	};
}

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
			koordinat: null,
			radiusMinMeter: '',
			radiusMaxMeter: '',
			kontrakMulai: '',
			kontrakBerakhir: ''
		};
	}

	return {
		nama: mitra.nama,
		alamat: mitra.alamat,
		programKeahlian: mitra.programKeahlian,
		koordinat: { ...mitra.koordinat },
		radiusMinMeter: String(mitra.radiusMinMeter),
		radiusMaxMeter: String(mitra.radiusMaxMeter),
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

	const koordinat = values.koordinat;
	const koordinatValid =
		koordinat !== null &&
		Number.isFinite(koordinat.latitude) &&
		Number.isFinite(koordinat.longitude) &&
		koordinat.latitude >= -90 &&
		koordinat.latitude <= 90 &&
		koordinat.longitude >= -180 &&
		koordinat.longitude <= 180;
	if (koordinat === null) {
		errors.koordinat = 'Pilih lokasi di peta terlebih dahulu.';
	} else if (!koordinatValid) {
		errors.koordinat = 'Koordinat lokasi tidak valid.';
	}

	const radiusMin = parseAngka(values.radiusMinMeter);
	if (values.radiusMinMeter.trim() === '') {
		errors.radiusMinMeter = 'Radius minimum wajib diisi.';
	} else if (radiusMin === null || !Number.isInteger(radiusMin)) {
		errors.radiusMinMeter = 'Radius minimum harus berupa angka bulat.';
	} else if (radiusMin < 1) {
		errors.radiusMinMeter = 'Radius minimum minimal 1 meter.';
	}

	const radiusMax = parseAngka(values.radiusMaxMeter);
	if (values.radiusMaxMeter.trim() === '') {
		errors.radiusMaxMeter = 'Radius maksimum wajib diisi.';
	} else if (radiusMax === null || !Number.isInteger(radiusMax)) {
		errors.radiusMaxMeter = 'Radius maksimum harus berupa angka bulat.';
	} else if (radiusMax < 1) {
		errors.radiusMaxMeter = 'Radius maksimum minimal 1 meter.';
	} else if (radiusMin !== null && Number.isInteger(radiusMin) && radiusMin >= 1 && radiusMax < radiusMin) {
		errors.radiusMaxMeter = 'Radius maksimum harus lebih besar dari atau sama dengan radius minimum.';
	}

	const kontrak = validasiRentangKontrak(values.kontrakMulai, values.kontrakBerakhir);
	if (kontrak.errors.kontrakMulai) errors.kontrakMulai = kontrak.errors.kontrakMulai;
	if (kontrak.errors.kontrakBerakhir) errors.kontrakBerakhir = kontrak.errors.kontrakBerakhir;

	if (
		Object.keys(errors).length > 0 ||
		!programValid ||
		!koordinatValid ||
		koordinat === null ||
		radiusMin === null ||
		radiusMax === null ||
		!kontrak.data
	) {
		return { data: null, errors };
	}

	const koordinatTersimpan: MitraKoordinat = { ...koordinat };
	const data: MitraLokasiInput = {
		nama,
		alamat,
		programKeahlian: programValue,
		koordinat: koordinatTersimpan,
		radiusMinMeter: radiusMin,
		radiusMaxMeter: radiusMax,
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

export function formatRadius(radiusMinMeter: number, radiusMaxMeter: number): string {
	return `Min ${radiusMinMeter} m · Maks ${radiusMaxMeter} m`;
}
