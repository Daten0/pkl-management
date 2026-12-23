import type { ProgramKeahlian } from './constants.ts';

export type StatusGrup = 'Sudah Diverifikasi' | 'Belum Diverifikasi';

export type GrupPkl = {
	id: string;
	namaLokasiPkl: string;
	programKeahlian: ProgramKeahlian;
	status: StatusGrup;
	anggota: string[];
};

export type FilterProgram = 'Semua' | ProgramKeahlian;

export type FilterStatus = 'Semua' | StatusGrup;

export type DialogState = { type: 'tutup' } | { type: 'hapus'; grup: GrupPkl };
