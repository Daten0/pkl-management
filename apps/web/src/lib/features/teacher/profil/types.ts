import type { ProgramKeahlian } from './constants.ts';

export interface ProfilGuru {
	nama: string;
	nip: string;
	programKeahlian: readonly [ProgramKeahlian, ...ProgramKeahlian[]];
	fotoUrl?: string;
}

export type ProfilGuruField = 'nama' | 'nip';
