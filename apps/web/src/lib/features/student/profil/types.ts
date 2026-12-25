import type { ProgramKeahlian } from './constants.ts';

export interface StudentProfile {
	nis: string;
	namaLengkap: string;
	programKeahlian: ProgramKeahlian;
	kelas: string;
	fotoUrl?: string;
}

export type ProfileField = 'nis' | 'namaLengkap' | 'programKeahlian' | 'kelas';
