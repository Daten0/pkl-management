export const PROGRAM_KEAHLIAN = [
	'Teknik Komputer dan Jaringan',
	'Rekayasa Perangkat Lunak',
	'Multimedia',
	'Desain Komunikasi Visual',
	'Akuntansi dan Keuangan Lembaga'
] as const;

export type ProgramKeahlian = (typeof PROGRAM_KEAHLIAN)[number];

export const PROFILE_PHOTO_MIME_TYPES = ['image/jpeg', 'image/png'];
export const PROFILE_PHOTO_ACCEPT = PROFILE_PHOTO_MIME_TYPES.join(',');
export const PROFILE_PHOTO_MAX_SIZE = 5 * 1024 * 1024;
export const PROFILE_PHOTO_ERROR_FORMAT = 'Foto harus berupa JPEG atau PNG.';
export const PROFILE_PHOTO_ERROR_SIZE = 'Ukuran foto maksimal 5 MB.';
