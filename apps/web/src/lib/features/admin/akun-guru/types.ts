import type { ProgramKeahlian } from './constants.ts';

export type Guru = {
	id: string;
	nama: string;
	nip: string;
	programKeahlian: readonly [ProgramKeahlian, ...ProgramKeahlian[]];
	fotoUrl?: string;
};

export type GuruField = 'nama' | 'nip';

export type FilterProgram = 'Semua' | ProgramKeahlian;

export type DialogState = { type: 'tutup' } | { type: 'hapus'; guru: Guru };
