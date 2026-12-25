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
		anggota: ['Andi Muhammad Fadli', 'Siti Nurhaliza Putri', 'Bagus Setiawan'],
		mitraId: 'mitra-001',
		tanggalMasuk: '2026-07-01',
		tanggalSelesai: '2026-12-31',
		ketua: 'Andi Muhammad Fadli',
		guruPembimbingId: '6b1e4f2a-8c3d-4a7b-9e5f-1d2c3b4a5e6f'
	},
	{
		id: '5c7729e2-17f1-4ea4-818d-3c543d425ca6',
		namaLokasiPkl: 'CV Solusi Jaringan Timur',
		programKeahlian: 'Teknik Komputer dan Jaringan',
		status: 'Belum Diverifikasi',
		anggota: ['Rizky Ramadhan Saputra', 'Fajar Nugroho'],
		mitraId: 'mitra-002',
		tanggalMasuk: '2026-07-01',
		tanggalSelesai: '2026-12-31',
		ketua: 'Rizky Ramadhan Saputra',
		guruPembimbingId: 'c1e5a9d3-7b2f-4d4a-9e6b-5c7f1d3b5a8e'
	},
	{
		id: '25e5ac4a-a5b3-4e15-8eb8-f0718717821a',
		namaLokasiPkl: 'PT Makassar Digital Nusantara',
		programKeahlian: 'Rekayasa Perangkat Lunak',
		status: 'Sudah Diverifikasi',
		anggota: ['Ayu Wulandari', 'Muhammad Rizky Pratama'],
		mitraId: 'mitra-003',
		tanggalMasuk: '2026-07-01',
		tanggalSelesai: '2026-12-31',
		ketua: 'Ayu Wulandari',
		guruPembimbingId: 'a7c2e9d4-3f1b-4b6c-8d2e-5f7a9c1b3d4e'
	},
	{
		id: '3fd0f7f1-898e-4751-a616-ee184592ff96',
		namaLokasiPkl: 'Studio Kreatif Celebes',
		programKeahlian: 'Desain Komunikasi Visual',
		status: 'Belum Diverifikasi',
		anggota: ['Nur Aisyah Ramadhani', 'Rizky Ramadhan Saputra'],
		mitraId: 'mitra-004',
		tanggalMasuk: '2026-07-01',
		tanggalSelesai: '2026-12-31',
		ketua: 'Nur Aisyah Ramadhani',
		guruPembimbingId: 'e4b8a1c6-7d3f-4d9e-b2c4-6a8e0f2d4b6c'
	},
	{
		id: '68630e25-1abc-47c5-9dd2-be9c6facb84a',
		namaLokasiPkl: 'Kantor Akuntan Publik Hasanuddin',
		programKeahlian: 'Akuntansi dan Keuangan Lembaga',
		status: 'Sudah Diverifikasi',
		anggota: ['Intan Permata Sari', 'Ahmad Fauzan Akbar'],
		mitraId: 'mitra-005',
		tanggalMasuk: '2026-07-01',
		tanggalSelesai: '2026-12-31',
		ketua: 'Intan Permata Sari',
		guruPembimbingId: '2f6a8c4e-9b1d-4e2f-9c3a-7d5b9f1e3c5a'
	},
	{
		id: '2f2133d5-7cce-4c00-a96a-aa65067558fc',
		namaLokasiPkl: 'Dinas Komunikasi dan Informatika Kota Makassar',
		programKeahlian: 'Multimedia',
		status: 'Belum Diverifikasi',
		anggota: ['Dewi Lestari Anggraini', 'Putri Amelia Sari'],
		mitraId: 'mitra-006',
		tanggalMasuk: '2026-07-01',
		tanggalSelesai: '2026-12-31',
		ketua: 'Dewi Lestari Anggraini',
		guruPembimbingId: '1d9f3b6c-5e2a-4c8d-a7f1-2b4c6e8a0d3f'
	},
	{
		id: '2732c8f3-710d-45e7-9db7-81596ab5171d',
		namaLokasiPkl: 'PT Pelindo Regional IV Makassar',
		programKeahlian: 'Teknik Komputer dan Jaringan',
		status: 'Sudah Diverifikasi',
		anggota: ['Fajar Nugroho', 'Andi Muhammad Fadli'],
		mitraId: 'mitra-007',
		tanggalMasuk: '2026-07-01',
		tanggalSelesai: '2026-12-31',
		ketua: 'Fajar Nugroho',
		guruPembimbingId: '3a7c1e5f-8b2d-4a3c-9f4e-6d8b0c2a4e6f'
	},
	{
		id: 'e451f710-55d0-482d-9259-d2ddb3baab88',
		namaLokasiPkl: 'Rumah Kreatif Makassar',
		programKeahlian: 'Rekayasa Perangkat Lunak',
		status: 'Belum Diverifikasi',
		anggota: ['Ayu Wulandari', 'Bagus Setiawan'],
		mitraId: 'mitra-008',
		tanggalMasuk: '2026-07-01',
		tanggalSelesai: '2026-12-31',
		ketua: 'Ayu Wulandari',
		guruPembimbingId: '9c3e7a1f-2b4d-4f5a-8e6c-0a2c4e6b8d1f'
	}
];
