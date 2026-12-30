import type { NamaKelas } from '#lib/utils/kelas.ts';
import type { ProgramKeahlian } from './constants.ts';

export type StatusGrup = 'Sudah Diverifikasi' | 'Belum Diverifikasi';

export type MentorGrup = {
	nama: string;
	phone: string;
};

export type GrupPkl = {
	id: string;
	programKeahlian: ProgramKeahlian;
	status: StatusGrup;
	mitraId: string;
	tanggalMasuk: string;
	tanggalSelesai: string;
	anggotaIds: string[];
	ketuaId: string;
	guruPembimbingId: string | null;
	mentor: MentorGrup;
};

export type GrupPklRingkasan = {
	totalGrup: number;
	sudahDiverifikasi: number;
	belumDiverifikasi: number;
};

export type FilterProgram = 'Semua' | ProgramKeahlian;

export type FilterStatus = 'Semua' | StatusGrup;

export type OpsiMitraGrup = {
	id: string;
	nama: string;
	alamat: string;
	programKeahlian: ProgramKeahlian;
};

export type OpsiSiswaGrup = {
	id: string;
	nama: string;
	nis: string;
	kelas: NamaKelas;
	programKeahlian: ProgramKeahlian;
};

export type OpsiGuruGrup = {
	id: string;
	nama: string;
	nip: string;
	programKeahlian: readonly ProgramKeahlian[];
};

export type OpsiGrupPkl = {
	mitraList: readonly OpsiMitraGrup[];
	siswaList: readonly OpsiSiswaGrup[];
	guruList: readonly OpsiGuruGrup[];
};

export type OpsiTurunanGrup = {
	mitraList: OpsiMitraGrup[];
	siswaList: OpsiSiswaGrup[];
	guruList: OpsiGuruGrup[];
};

export type OpsiPencarianGrup = {
	id: string;
	label: string;
	teksCari: string;
};

export type GrupPklFormValues = {
	programKeahlian: ProgramKeahlian | '';
	mitraId: string;
	tanggalMasuk: string;
	tanggalSelesai: string;
	anggotaIds: string[];
	ketuaId: string;
	guruId: string;
};

export type GrupPklFormField = keyof GrupPklFormValues;

export type GrupPklFormErrors = Partial<Record<GrupPklFormField, string>>;

export type BuatGrupPklInput = GrupPklFormValues & {
	programKeahlian: ProgramKeahlian;
};

export type GrupPklFormResult = {
	data: BuatGrupPklInput | null;
	errors: GrupPklFormErrors;
};

export type DialogState =
	| { type: 'tutup' }
	| { type: 'buat' }
	| { type: 'guru'; grupId: string }
	| { type: 'verifikasi'; grupId: string }
	| { type: 'hapus'; grup: GrupPkl };

export type HasilPerubahanGrup = {
	data: GrupPkl[] | null;
	error: string | null;
};
