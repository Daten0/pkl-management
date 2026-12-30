import type { NotifikasiAksi } from './types.ts';

export const DUMMY_NOTIFIKASI_AKSI: readonly NotifikasiAksi[] = [
	{
		jenis: 'grup-belum-verifikasi',
		id: 'notif-grup-001',
		namaGrup: 'Kelompok 1 - TKJ',
		programKeahlian: 'Teknik Komputer dan Jaringan',
		namaMitra: 'PT Telekomunikasi Indonesia Witel Makassar',
		diajukanPada: '2026-12-28'
	},
	{
		jenis: 'grup-belum-verifikasi',
		id: 'notif-grup-002',
		namaGrup: 'Kelompok 2 - RPL',
		programKeahlian: 'Rekayasa Perangkat Lunak',
		namaMitra: 'PT Makassar Digital Nusantara',
		diajukanPada: '2026-12-29'
	},
	{
		jenis: 'kontrak-kedaluwarsa',
		id: 'notif-kontrak-001',
		namaMitra: 'CV Solusi Jaringan Timur',
		alamat: 'Jl. Perintis Kemerdekaan KM 10, Makassar',
		berakhirPada: '2025-12-31'
	}
];
