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
export const TAMPILKAN_SURAT_MOU: boolean = false;

export const PETA_MAKASSAR = { latitude: -5.1477, longitude: 119.4327 } as const;
export const PETA_ZOOM_AWAL = 14;
export const PETA_ZOOM_HASIL_PENCARIAN = 18;
export const PETA_MAKS_ZOOM = 20;

export const SEKOLAH_MOU = {
	nama: 'SMK Negeri 6 Makassar',
	alamat: 'Jl. Pendidikan No. 6, Makassar, Sulawesi Selatan',
	penyelenggara: 'Sistem Informasi Manajemen PKL'
} as const;

export const INITIAL_MITRA: readonly MitraLokasi[] = [
	{
		id: 'mitra-001',
		nama: 'PT Telekomunikasi Indonesia Witel Makassar',
		alamat: 'Jl. Prof. Dr. Abdurrahman Basalamah No. 24, Makassar',
		programKeahlian: 'Teknik Komputer dan Jaringan',
		koordinat: { latitude: -5.1388, longitude: 119.4234 },
		radiusMinMeter: 100,
		radiusMaxMeter: 150,
		kontrak: { mulai: '2026-07-01', berakhir: '2028-06-30' }
	},
	{
		id: 'mitra-002',
		nama: 'CV Solusi Jaringan Timur',
		alamat: 'Jl. Perintis Kemerdekaan KM 10, Makassar',
		programKeahlian: 'Teknik Komputer dan Jaringan',
		koordinat: { latitude: -5.1167, longitude: 119.4877 },
		radiusMinMeter: 150,
		radiusMaxMeter: 200,
		kontrak: { mulai: '2025-01-01', berakhir: '2025-12-31' }
	},
	{
		id: 'mitra-003',
		nama: 'PT Makassar Digital Nusantara',
		alamat: 'Jl. Urip Sumoharjo No. 12, Makassar',
		programKeahlian: 'Rekayasa Perangkat Lunak',
		koordinat: { latitude: -5.135, longitude: 119.44 },
		radiusMinMeter: 80,
		radiusMaxMeter: 120,
		kontrak: { mulai: '2026-09-01', berakhir: '2028-08-31' }
	},
	{
		id: 'mitra-004',
		nama: 'Studio Kreatif Celebes',
		alamat: 'Jl. Haji Alauddin No. 88, Makassar',
		programKeahlian: 'Desain Komunikasi Visual',
		koordinat: { latitude: -5.158, longitude: 119.432 },
		radiusMinMeter: 60,
		radiusMaxMeter: 100,
		kontrak: { mulai: '2024-07-01', berakhir: '2025-06-30' }
	},
	{
		id: 'mitra-005',
		nama: 'Kantor Akuntan Publik Hasanuddin',
		alamat: 'Jl. Sultan Hasanuddin No. 7, Makassar',
		programKeahlian: 'Akuntansi dan Keuangan Lembaga',
		koordinat: { latitude: -5.1475, longitude: 119.4315 },
		radiusMinMeter: 50,
		radiusMaxMeter: 75,
		kontrak: { mulai: '2026-01-01', berakhir: '2027-12-31' }
	},
	{
		id: 'mitra-006',
		nama: 'Dinas Komunikasi dan Informatika Kota Makassar',
		alamat: 'Jl. Ahmad Yani No. 2, Makassar',
		programKeahlian: 'Multimedia',
		koordinat: { latitude: -5.125, longitude: 119.415 },
		radiusMinMeter: 200,
		radiusMaxMeter: 250,
		kontrak: { mulai: '2025-06-01', berakhir: '2026-05-31' }
	},
	{
		id: 'mitra-007',
		nama: 'PT Pelindo Regional IV Makassar',
		alamat: 'Jl. Sulawesi No. 1, Makassar',
		programKeahlian: 'Teknik Komputer dan Jaringan',
		koordinat: { latitude: -5.133, longitude: 119.404 },
		radiusMinMeter: 120,
		radiusMaxMeter: 180,
		kontrak: { mulai: '2026-08-15', berakhir: '2029-08-14' }
	},
	{
		id: 'mitra-008',
		nama: 'Rumah Kreatif Makassar',
		alamat: 'Jl. Perintis Kemerdekaan KM 9, Makassar',
		programKeahlian: 'Rekayasa Perangkat Lunak',
		koordinat: { latitude: -5.1125, longitude: 119.4785 },
		radiusMinMeter: 60,
		radiusMaxMeter: 90,
		kontrak: { mulai: '2026-11-01', berakhir: '2027-10-31' }
	}
];
