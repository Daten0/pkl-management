import type { Guru } from './types.ts';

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

export const FOTO_GURU_MIME_TYPES = ['image/jpeg', 'image/png'];
export const FOTO_GURU_ACCEPT = FOTO_GURU_MIME_TYPES.join(',');
export const FOTO_GURU_MAX_SIZE = 5 * 1024 * 1024;
export const FOTO_GURU_ERROR_FORMAT = 'Foto harus berupa JPEG atau PNG.';
export const FOTO_GURU_ERROR_SIZE = 'Ukuran foto maksimal 5 MB.';

export const PASSWORD_MIN_LENGTH = 8;

export const NIP_ERROR = 'NIP harus terdiri dari 18 digit angka.';

export const INITIAL_GURU: readonly Guru[] = [
	{
		id: '6b1e4f2a-8c3d-4a7b-9e5f-1d2c3b4a5e6f',
		nama: 'Bambang Sutrisno',
		nip: '198504122010011001',
		programKeahlian: ['Teknik Komputer dan Jaringan']
	},
	{
		id: 'a7c2e9d4-3f1b-4b6c-8d2e-5f7a9c1b3d4e',
		nama: 'Dewi Kartika Sari',
		nip: '198706232011012002',
		programKeahlian: ['Rekayasa Perangkat Lunak', 'Teknik Komputer dan Jaringan']
	},
	{
		id: '1d9f3b6c-5e2a-4c8d-a7f1-2b4c6e8a0d3f',
		nama: 'Hendra Wijaya',
		nip: '198209142009011003',
		programKeahlian: ['Multimedia']
	},
	{
		id: 'e4b8a1c6-7d3f-4d9e-b2c4-6a8e0f2d4b6c',
		nama: 'Rina Marlina',
		nip: '199003052014012004',
		programKeahlian: ['Desain Komunikasi Visual', 'Multimedia']
	},
	{
		id: '2f6a8c4e-9b1d-4e2f-9c3a-7d5b9f1e3c5a',
		nama: 'Agus Salim',
		nip: '198811172012011005',
		programKeahlian: ['Akuntansi dan Keuangan Lembaga']
	},
	{
		id: '9c3e7a1f-2b4d-4f5a-8e6c-0a2c4e6b8d1f',
		nama: 'Lestari Handayani',
		nip: '198402282008012006',
		programKeahlian: ['Rekayasa Perangkat Lunak']
	},
	{
		id: '3a7c1e5f-8b2d-4a3c-9f4e-6d8b0c2a4e6f',
		nama: 'Yusuf Maulana',
		nip: '199105192015011007',
		programKeahlian: [
			'Teknik Komputer dan Jaringan',
			'Rekayasa Perangkat Lunak',
			'Multimedia'
		]
	},
	{
		id: 'b8d2f4a6-1c3e-4b5d-a7f9-2e4c6a8d0b3f',
		nama: 'Fitriani Rahma',
		nip: '198612092010012008',
		programKeahlian: ['Desain Komunikasi Visual']
	},
	{
		id: '4e6a8c0d-2f4b-4c6e-8a0c-3d5f7b9e1a2c',
		nama: 'Siti Aminah',
		nip: '198908302013011009',
		programKeahlian: ['Akuntansi dan Keuangan Lembaga']
	},
	{
		id: 'c1e5a9d3-7b2f-4d4a-9e6b-5c7f1d3b5a8e',
		nama: 'Rudi Hartono',
		nip: '198304162007011010',
		programKeahlian: ['Teknik Komputer dan Jaringan']
	},
	{
		id: '7f3b9d1e-5a2c-4e7f-a3c5-8b0d2f4a6c9e',
		nama: 'Nurul Hidayah',
		nip: '199202102016012011',
		programKeahlian: ['Multimedia']
	},
	{
		id: 'd5a9c3e7-1f4b-4f2d-8b6e-0c2a4d6f8b1e',
		nama: 'Taufik Hidayat',
		nip: '198710252011011012',
		programKeahlian: ['Rekayasa Perangkat Lunak']
	}
];
