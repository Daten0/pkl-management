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
		programKeahlian: 'Teknik Komputer dan Jaringan',
		status: 'Sudah Diverifikasi',
		mitraId: 'mitra-001',
		tanggalMasuk: '2026-07-01',
		tanggalSelesai: '2026-12-31',
		anggotaIds: [
			'3f6c1a2b-7d4e-4c8f-9a1b-2d3e4f5a6b7c',
			'9d1f3b5c-7a9e-4c1d-8f2b-4e6a8c0d2f5b',
			'5e7a9c1d-3f5b-4c7e-9a1c-3e5b7d9f0a2c'
		],
		ketuaId: '3f6c1a2b-7d4e-4c8f-9a1b-2d3e4f5a6b7c',
		guruPembimbingId: '6b1e4f2a-8c3d-4a7b-9e5f-1d2c3b4a5e6f',
		mentor: { nama: 'Rahmat Hidayat', phone: '081241234501' }
	},
	{
		id: '5c7729e2-17f1-4ea4-818d-3c543d425ca6',
		programKeahlian: 'Teknik Komputer dan Jaringan',
		status: 'Belum Diverifikasi',
		mitraId: 'mitra-002',
		tanggalMasuk: '2026-07-01',
		tanggalSelesai: '2026-12-31',
		anggotaIds: [
			'5e7a9c1d-3f5b-4c7e-9a1c-3e5b7d9f0a2c',
			'9d1f3b5c-7a9e-4c1d-8f2b-4e6a8c0d2f5b'
		],
		ketuaId: '5e7a9c1d-3f5b-4c7e-9a1c-3e5b7d9f0a2c',
		guruPembimbingId: null,
		mentor: { nama: 'Yusuf Alamsyah', phone: '081352345602' }
	},
	{
		id: '25e5ac4a-a5b3-4e15-8eb8-f0718717821a',
		programKeahlian: 'Rekayasa Perangkat Lunak',
		status: 'Sudah Diverifikasi',
		mitraId: 'mitra-003',
		tanggalMasuk: '2026-07-01',
		tanggalSelesai: '2026-12-31',
		anggotaIds: [
			'0f2d4b6a-8c0e-4d2f-b6a8-4c6e0f2d4b7a',
			'2c4e6a8b-0d2f-4e6a-9c4b-7d9f1b3e5a8c'
		],
		ketuaId: '0f2d4b6a-8c0e-4d2f-b6a8-4c6e0f2d4b7a',
		guruPembimbingId: 'a7c2e9d4-3f1b-4b6c-8d2e-5f7a9c1b3d4e',
		mentor: { nama: 'Dina Pratiwi', phone: '081453456703' }
	},
	{
		id: '3fd0f7f1-898e-4751-a616-ee184592ff96',
		programKeahlian: 'Desain Komunikasi Visual',
		status: 'Belum Diverifikasi',
		mitraId: 'mitra-004',
		tanggalMasuk: '2026-07-01',
		tanggalSelesai: '2026-12-31',
		anggotaIds: [
			'1b5d7f9a-3c5e-4b7d-a9f1-2e4c6a8b0d3f',
			'4a6c8e0f-2b4d-4f6a-8c0e-1d3b5a7c9e2f'
		],
		ketuaId: '1b5d7f9a-3c5e-4b7d-a9f1-2e4c6a8b0d3f',
		guruPembimbingId: 'e4b8a1c6-7d3f-4d9e-b2c4-6a8e0f2d4b6c',
		mentor: { nama: 'Andi Tenri', phone: '081254567804' }
	},
	{
		id: '68630e25-1abc-47c5-9dd2-be9c6facb84a',
		programKeahlian: 'Akuntansi dan Keuangan Lembaga',
		status: 'Sudah Diverifikasi',
		mitraId: 'mitra-005',
		tanggalMasuk: '2026-07-01',
		tanggalSelesai: '2026-12-31',
		anggotaIds: [
			'b3d5f7a9-1c3e-4a5b-8d9f-0e2c4a6b8d1f',
			'6e8a0c2d-4f6b-4d8e-b1c3-5a7f9e2d4b6c'
		],
		ketuaId: 'b3d5f7a9-1c3e-4a5b-8d9f-0e2c4a6b8d1f',
		guruPembimbingId: '2f6a8c4e-9b1d-4e2f-9c3a-7d5b9f1e3c5a',
		mentor: { nama: 'Hasanuddin Rahim', phone: '081355678905' }
	},
	{
		id: '2f2133d5-7cce-4c00-a96a-aa65067558fc',
		programKeahlian: 'Multimedia',
		status: 'Belum Diverifikasi',
		mitraId: 'mitra-006',
		tanggalMasuk: '2026-07-01',
		tanggalSelesai: '2026-12-31',
		anggotaIds: [
			'7f9b1d3e-5a7c-4b9d-a3e5-8c0b2d4f6a9e',
			'c4e8a1b3-5d7f-4a2c-9e6b-8f0d1c3a5b7e'
		],
		ketuaId: '7f9b1d3e-5a7c-4b9d-a3e5-8c0b2d4f6a9e',
		guruPembimbingId: '1d9f3b6c-5e2a-4c8d-a7f1-2b4c6e8a0d3f',
		mentor: { nama: 'Siti Rahmawati', phone: '081456789006' }
	},
	{
		id: '2732c8f3-710d-45e7-9db7-81596ab5171d',
		programKeahlian: 'Teknik Komputer dan Jaringan',
		status: 'Sudah Diverifikasi',
		mitraId: 'mitra-007',
		tanggalMasuk: '2026-07-01',
		tanggalSelesai: '2026-12-31',
		anggotaIds: [
			'5e7a9c1d-3f5b-4c7e-9a1c-3e5b7d9f0a2c',
			'3f6c1a2b-7d4e-4c8f-9a1b-2d3e4f5a6b7c'
		],
		ketuaId: '5e7a9c1d-3f5b-4c7e-9a1c-3e5b7d9f0a2c',
		guruPembimbingId: '3a7c1e5f-8b2d-4a3c-9f4e-6d8b0c2a4e6f',
		mentor: { nama: 'Agus Pratama', phone: '081257890107' }
	},
	{
		id: 'e451f710-55d0-482d-9259-d2ddb3baab88',
		programKeahlian: 'Rekayasa Perangkat Lunak',
		status: 'Belum Diverifikasi',
		mitraId: 'mitra-008',
		tanggalMasuk: '2026-07-01',
		tanggalSelesai: '2026-12-31',
		anggotaIds: [
			'0f2d4b6a-8c0e-4d2f-b6a8-4c6e0f2d4b7a',
			'2c4e6a8b-0d2f-4e6a-9c4b-7d9f1b3e5a8c'
		],
		ketuaId: '0f2d4b6a-8c0e-4d2f-b6a8-4c6e0f2d4b7a',
		guruPembimbingId: '9c3e7a1f-2b4d-4f5a-8e6c-0a2c4e6b8d1f',
		mentor: { nama: 'Nurul Fadhilah', phone: '081358901208' }
	}
];
