import type { GrupPkl } from './types.ts';

export const PROGRAM_KEAHLIAN = [
	'Teknik Komputer dan Jaringan',
	'Rekayasa Perangkat Lunak',
	'Multimedia',
	'Desain Komunikasi Visual',
	'Akuntansi dan Keuangan Lembaga'
] as const;

export type ProgramKeahlian = (typeof PROGRAM_KEAHLIAN)[number];

export const SEMUA_PROGRAM = 'Semua' as const;

export const STATUS_GRUP = ['Sudah Diverifikasi', 'Belum Diverifikasi'] as const;

export const SEMUA_STATUS = 'Semua' as const;

export const PAGE_SIZE = 5;
export const MAX_PAGE_BUTTONS = 5;

export const INITIAL_GRUP_PKL: readonly GrupPkl[] = [
	{
		id: 'c32d3091-26f9-492c-b700-aeea250b1a11',
		namaLokasiPkl: 'PT Telekomunikasi Indonesia Witel Makassar',
		programKeahlian: 'Teknik Komputer dan Jaringan',
		status: 'Sudah Diverifikasi',
		anggota: ['Andi Muhammad Fadli', 'Siti Nurhaliza Putri', 'Bagus Setiawan']
	},
	{
		id: '5c7729e2-17f1-4ea4-818d-3c543d425ca6',
		namaLokasiPkl: 'CV Solusi Jaringan Timur',
		programKeahlian: 'Teknik Komputer dan Jaringan',
		status: 'Belum Diverifikasi',
		anggota: ['Rizky Ramadhan Saputra', 'Fajar Nugroho']
	},
	{
		id: '25e5ac4a-a5b3-4e15-8eb8-f0718717821a',
		namaLokasiPkl: 'PT Makassar Digital Nusantara',
		programKeahlian: 'Rekayasa Perangkat Lunak',
		status: 'Sudah Diverifikasi',
		anggota: ['Ayu Wulandari', 'Muhammad Rizky Pratama']
	},
	{
		id: '3fd0f7f1-898e-4751-a616-ee184592ff96',
		namaLokasiPkl: 'Studio Kreatif Celebes',
		programKeahlian: 'Desain Komunikasi Visual',
		status: 'Belum Diverifikasi',
		anggota: ['Nur Aisyah Ramadhani', 'Rizky Ramadhan Saputra']
	},
	{
		id: '68630e25-1abc-47c5-9dd2-be9c6facb84a',
		namaLokasiPkl: 'Kantor Akuntan Publik Hasanuddin',
		programKeahlian: 'Akuntansi dan Keuangan Lembaga',
		status: 'Sudah Diverifikasi',
		anggota: ['Intan Permata Sari', 'Ahmad Fauzan Akbar']
	},
	{
		id: '2f2133d5-7cce-4c00-a96a-aa65067558fc',
		namaLokasiPkl: 'Dinas Komunikasi dan Informatika Kota Makassar',
		programKeahlian: 'Multimedia',
		status: 'Belum Diverifikasi',
		anggota: ['Dewi Lestari Anggraini', 'Putri Amelia Sari']
	},
	{
		id: '2732c8f3-710d-45e7-9db7-81596ab5171d',
		namaLokasiPkl: 'PT Pelindo Regional IV Makassar',
		programKeahlian: 'Teknik Komputer dan Jaringan',
		status: 'Sudah Diverifikasi',
		anggota: ['Fajar Nugroho', 'Andi Muhammad Fadli']
	},
	{
		id: 'e451f710-55d0-482d-9259-d2ddb3baab88',
		namaLokasiPkl: 'Rumah Kreatif Makassar',
		programKeahlian: 'Rekayasa Perangkat Lunak',
		status: 'Belum Diverifikasi',
		anggota: ['Ayu Wulandari', 'Bagus Setiawan']
	}
];
