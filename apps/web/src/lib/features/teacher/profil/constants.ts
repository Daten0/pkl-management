import type { ProfilGuru } from './types.ts';

export const PROGRAM_KEAHLIAN = [
	'Teknik Komputer dan Jaringan',
	'Rekayasa Perangkat Lunak',
	'Multimedia',
	'Desain Komunikasi Visual',
	'Akuntansi dan Keuangan Lembaga'
] as const;

export type ProgramKeahlian = (typeof PROGRAM_KEAHLIAN)[number];

export const FOTO_PROFIL_MIME_TYPES = ['image/jpeg', 'image/png'];
export const FOTO_PROFIL_ACCEPT = FOTO_PROFIL_MIME_TYPES.join(',');
export const FOTO_PROFIL_MAX_SIZE = 5 * 1024 * 1024;
export const FOTO_PROFIL_ERROR_FORMAT = 'Foto harus berupa JPEG atau PNG.';
export const FOTO_PROFIL_ERROR_SIZE = 'Ukuran foto maksimal 5 MB.';

export const PASSWORD_MIN_LENGTH = 8;
export const NIP_ERROR = 'NIP harus terdiri dari 18 digit angka.';

export const DUMMY_PROFIL_GURU: ProfilGuru = {
	nama: 'Budi Santoso, S.Kom., M.T.',
	nip: '198504122010011001',
	programKeahlian: ['Teknik Komputer dan Jaringan', 'Rekayasa Perangkat Lunak']
};
