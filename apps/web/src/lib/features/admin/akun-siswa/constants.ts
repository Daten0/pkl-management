import type { Siswa } from './types.ts';

export const PROGRAM_KEAHLIAN = [
	'Teknik Komputer dan Jaringan',
	'Rekayasa Perangkat Lunak',
	'Multimedia',
	'Desain Komunikasi Visual',
	'Akuntansi dan Keuangan Lembaga'
] as const;

export type ProgramKeahlian = (typeof PROGRAM_KEAHLIAN)[number];

export const SEMUA_PROGRAM = 'Semua' as const;

export const PAGE_SIZE = 5;
export const MAX_PAGE_BUTTONS = 5;

export const FOTO_SISWA_MIME_TYPES = ['image/jpeg', 'image/png'];
export const FOTO_SISWA_ACCEPT = FOTO_SISWA_MIME_TYPES.join(',');
export const FOTO_SISWA_MAX_SIZE = 5 * 1024 * 1024;
export const FOTO_SISWA_ERROR_FORMAT = 'Foto harus berupa JPEG atau PNG.';
export const FOTO_SISWA_ERROR_SIZE = 'Ukuran foto maksimal 5 MB.';

export const PASSWORD_MIN_LENGTH = 8;

export const INITIAL_SISWA: readonly Siswa[] = [
	{
		id: '3f6c1a2b-7d4e-4c8f-9a1b-2d3e4f5a6b7c',
		nama: 'Andi Muhammad Fadli',
		nis: '0051234501',
		programKeahlian: 'Teknik Komputer dan Jaringan',
		kelas: 'XII TKJ 1'
	},
	{
		id: '8a2d4c6e-1b3f-4e5a-8c7d-9e0f1a2b3c4d',
		nama: 'Siti Nurhaliza Putri',
		nis: '0051234502',
		programKeahlian: 'Rekayasa Perangkat Lunak',
		kelas: 'XI RPL 1'
	},
	{
		id: 'c4e8a1b3-5d7f-4a2c-9e6b-8f0d1c3a5b7e',
		nama: 'Muhammad Rizky Pratama',
		nis: '0051234503',
		programKeahlian: 'Multimedia',
		kelas: 'XII MM 2'
	},
	{
		id: '1b5d7f9a-3c5e-4b7d-a9f1-2e4c6a8b0d3f',
		nama: 'Nur Aisyah Ramadhani',
		nis: '0051234504',
		programKeahlian: 'Desain Komunikasi Visual',
		kelas: 'XI DKV 1'
	},
	{
		id: '6e8a0c2d-4f6b-4d8e-b1c3-5a7f9e2d4b6c',
		nama: 'Ahmad Fauzan Akbar',
		nis: '0051234505',
		programKeahlian: 'Akuntansi dan Keuangan Lembaga',
		kelas: 'XII AKL 1'
	},
	{
		id: '9d1f3b5c-7a9e-4c1d-8f2b-4e6a8c0d2f5b',
		nama: 'Putri Amelia Sari',
		nis: '0051234506',
		programKeahlian: 'Teknik Komputer dan Jaringan',
		kelas: 'XI TKJ 2'
	},
	{
		id: '2c4e6a8b-0d2f-4e6a-9c4b-7d9f1b3e5a8c',
		nama: 'Bagus Setiawan',
		nis: '0051234507',
		programKeahlian: 'Rekayasa Perangkat Lunak',
		kelas: 'XII RPL 2'
	},
	{
		id: '7f9b1d3e-5a7c-4b9d-a3e5-8c0b2d4f6a9e',
		nama: 'Dewi Lestari Anggraini',
		nis: '0051234508',
		programKeahlian: 'Multimedia',
		kelas: 'X MM 1'
	},
	{
		id: '4a6c8e0f-2b4d-4f6a-8c0e-1d3b5a7c9e2f',
		nama: 'Rizky Ramadhan Saputra',
		nis: '0051234509',
		programKeahlian: 'Desain Komunikasi Visual',
		kelas: 'XII DKV 1'
	},
	{
		id: 'b3d5f7a9-1c3e-4a5b-8d9f-0e2c4a6b8d1f',
		nama: 'Intan Permata Sari',
		nis: '0051234510',
		programKeahlian: 'Akuntansi dan Keuangan Lembaga',
		kelas: 'XI AKL 2'
	},
	{
		id: '5e7a9c1d-3f5b-4c7e-9a1c-3e5b7d9f0a2c',
		nama: 'Fajar Nugroho',
		nis: '0051234511',
		programKeahlian: 'Teknik Komputer dan Jaringan',
		kelas: 'X TKJ 1'
	},
	{
		id: '0f2d4b6a-8c0e-4d2f-b6a8-4c6e0f2d4b7a',
		nama: 'Ayu Wulandari',
		nis: '0051234512',
		programKeahlian: 'Rekayasa Perangkat Lunak',
		kelas: 'X RPL 1'
	}
];
