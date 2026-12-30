import type { ProgramKeahlian } from './constants.ts';

export type { ProgramKeahlian } from './constants.ts';

export type MitraKoordinat = {
	latitude: number;
	longitude: number;
};

export type MitraBoundingBox = {
	minLat: number;
	maxLat: number;
	minLng: number;
	maxLng: number;
};

export type MitraKontrak = {
	mulai: string;
	berakhir: string;
};

export type StatusKontrak = 'Aktif' | 'Non-Aktif';

export type MitraRingkasan = {
	totalMitra: number;
	kontrakAktif: number;
	kontrakNonAktif: number;
};

export type MitraLokasi = {
	id: string;
	nama: string;
	alamat: string;
	programKeahlian: ProgramKeahlian;
	koordinat: MitraKoordinat;
	radiusMinMeter: number;
	radiusMaxMeter: number;
	kontrak: MitraKontrak;
};

export type MitraLokasiInput = {
	nama: string;
	alamat: string;
	programKeahlian: ProgramKeahlian;
	koordinat: MitraKoordinat;
	radiusMinMeter: number;
	radiusMaxMeter: number;
	kontrak: MitraKontrak;
};

export type FilterProgram = 'Semua' | ProgramKeahlian;

export type MitraFormValues = {
	nama: string;
	alamat: string;
	programKeahlian: ProgramKeahlian | '';
	koordinat: MitraKoordinat | null;
	radiusMinMeter: string;
	radiusMaxMeter: string;
	kontrakMulai: string;
	kontrakBerakhir: string;
};

export type MitraLokasiSelection = {
	koordinat: MitraKoordinat;
	radiusMinMeter: string;
	radiusMaxMeter: string;
};

export type MitraFormField = keyof MitraFormValues;

export type MitraFormErrors = Partial<Record<MitraFormField, string>>;

export type MitraFormResult = {
	data: MitraLokasiInput | null;
	errors: MitraFormErrors;
};

export type MitraPerpanjangValues = {
	kontrakMulai: string;
	kontrakBerakhir: string;
};

export type MitraPerpanjangErrors = Partial<Record<keyof MitraPerpanjangValues, string>>;

export type MitraPerpanjangResult = {
	data: MitraKontrak | null;
	errors: MitraPerpanjangErrors;
};

export type MitraDialogState =
	| { type: 'tutup' }
	| { type: 'tambah' }
	| { type: 'edit'; mitra: MitraLokasi }
	| { type: 'hapus'; mitra: MitraLokasi }
	| { type: 'perpanjang'; mitra: MitraLokasi };
