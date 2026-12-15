import type { ProgramKeahlian } from './constants.ts';

export type { ProgramKeahlian } from './constants.ts';

export type MitraKoordinat = {
	latitude: number;
	longitude: number;
};

export type MitraLokasi = {
	id: string;
	nama: string;
	alamat: string;
	programKeahlian: ProgramKeahlian;
	koordinat: MitraKoordinat;
	radiusMeter: number;
};

export type MitraLokasiInput = {
	nama: string;
	alamat: string;
	programKeahlian: ProgramKeahlian;
	koordinat: MitraKoordinat;
	radiusMeter: number;
};

export type FilterProgram = 'Semua' | ProgramKeahlian;

export type MitraFormValues = {
	nama: string;
	alamat: string;
	programKeahlian: ProgramKeahlian | '';
	latitude: string;
	longitude: string;
	radiusMeter: string;
};

export type MitraFormField = keyof MitraFormValues;

export type MitraFormErrors = Partial<Record<MitraFormField, string>>;

export type MitraFormResult = {
	data: MitraLokasiInput | null;
	errors: MitraFormErrors;
};

export type MitraDialogState =
	| { type: 'tutup' }
	| { type: 'tambah' }
	| { type: 'edit'; mitra: MitraLokasi }
	| { type: 'hapus'; mitra: MitraLokasi };
