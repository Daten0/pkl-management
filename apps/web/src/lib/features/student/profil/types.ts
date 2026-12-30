import type { NamaKelas } from '#lib/utils/kelas.ts';
import type { ProgramKeahlian } from './constants.ts';

export interface StudentProfile {
	nis: string;
	namaLengkap: string;
	programKeahlian: ProgramKeahlian;
	kelas: NamaKelas;
	fotoUrl?: string;
}

export type ProfileField = 'nis' | 'namaLengkap' | 'programKeahlian' | 'kelas';
