import type { MitraLokasi } from './types.ts';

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

export const INITIAL_MITRA: readonly MitraLokasi[] = [
	{
		id: 'mitra-001',
		nama: 'PT Telekomunikasi Indonesia Witel Makassar',
		alamat: 'Jl. Prof. Dr. Abdurrahman Basalamah No. 24, Makassar',
		programKeahlian: 'Teknik Komputer dan Jaringan',
		koordinat: { latitude: -5.1388, longitude: 119.4234 },
		radiusMeter: 150
	},
	{
		id: 'mitra-002',
		nama: 'CV Solusi Jaringan Timur',
		alamat: 'Jl. Perintis Kemerdekaan KM 10, Makassar',
		programKeahlian: 'Teknik Komputer dan Jaringan',
		koordinat: { latitude: -5.1167, longitude: 119.4877 },
		radiusMeter: 200
	},
	{
		id: 'mitra-003',
		nama: 'PT Makassar Digital Nusantara',
		alamat: 'Jl. Urip Sumoharjo No. 12, Makassar',
		programKeahlian: 'Rekayasa Perangkat Lunak',
		koordinat: { latitude: -5.135, longitude: 119.44 },
		radiusMeter: 120
	},
	{
		id: 'mitra-004',
		nama: 'Studio Kreatif Celebes',
		alamat: 'Jl. Haji Alauddin No. 88, Makassar',
		programKeahlian: 'Desain Komunikasi Visual',
		koordinat: { latitude: -5.158, longitude: 119.432 },
		radiusMeter: 100
	},
	{
		id: 'mitra-005',
		nama: 'Kantor Akuntan Publik Hasanuddin',
		alamat: 'Jl. Sultan Hasanuddin No. 7, Makassar',
		programKeahlian: 'Akuntansi dan Keuangan Lembaga',
		koordinat: { latitude: -5.1475, longitude: 119.4315 },
		radiusMeter: 75
	},
	{
		id: 'mitra-006',
		nama: 'Dinas Komunikasi dan Informatika Kota Makassar',
		alamat: 'Jl. Ahmad Yani No. 2, Makassar',
		programKeahlian: 'Multimedia',
		koordinat: { latitude: -5.125, longitude: 119.415 },
		radiusMeter: 250
	},
	{
		id: 'mitra-007',
		nama: 'PT Pelindo Regional IV Makassar',
		alamat: 'Jl. Sulawesi No. 1, Makassar',
		programKeahlian: 'Teknik Komputer dan Jaringan',
		koordinat: { latitude: -5.133, longitude: 119.404 },
		radiusMeter: 180
	},
	{
		id: 'mitra-008',
		nama: 'Rumah Kreatif Makassar',
		alamat: 'Jl. Perintis Kemerdekaan KM 9, Makassar',
		programKeahlian: 'Rekayasa Perangkat Lunak',
		koordinat: { latitude: -5.1125, longitude: 119.4785 },
		radiusMeter: 90
	}
];
