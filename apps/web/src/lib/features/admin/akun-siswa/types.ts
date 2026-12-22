import type { ProgramKeahlian } from './constants.ts';

export type Siswa = {
	id: string;
	nama: string;
	nis: string;
	programKeahlian: ProgramKeahlian;
	kelas: string;
	fotoUrl?: string;
};

export type SiswaField = 'nama' | 'nis' | 'programKeahlian' | 'kelas';

export type FilterProgram = 'Semua' | ProgramKeahlian;

export type DialogState = { type: 'tutup' } | { type: 'hapus'; siswa: Siswa };
