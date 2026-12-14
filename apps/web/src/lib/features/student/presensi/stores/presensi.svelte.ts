import { browser } from '$app/env';
import {
	StatusPresensi,
	type BuktiPresensi,
	type LokasiPresensi,
	type RiwayatPresensi
} from '#lib/features/student/presensi/types.ts';
import {
	DURASI_MINIMAL_MENIT,
	durasiMenit,
	hariKerjaWita,
	jamWita,
	statusJendelaPresensi,
	statusJendelaPulang,
	tanggalLabelWita,
	tanggalWita
} from '#lib/features/student/presensi/utils/waktu.ts';

const STORAGE_KEY = 'pkl:presensi:siswa:v2';

function hariKerjaSebelumnya(mundur: number, dari: Date): Date {
	let hasil = dari;
	let sisa = mundur;

	while (sisa > 0) {
		hasil = new Date(hasil.getTime() - 24 * 60 * 60 * 1000);
		if (hariKerjaWita(hasil)) sisa -= 1;
	}

	return hasil;
}

function buatDataContoh(): RiwayatPresensi[] {
	const sekarang = new Date();
	const kerja1 = hariKerjaSebelumnya(1, sekarang);
	const kerja2 = hariKerjaSebelumnya(2, sekarang);
	const kerja3 = hariKerjaSebelumnya(3, sekarang);
	const kerja4 = hariKerjaSebelumnya(4, sekarang);

	return [
		{
			id: 'contoh-hadir',
			tanggal: tanggalWita(kerja1),
			tanggalLabel: tanggalLabelWita(kerja1),
			status: StatusPresensi.Hadir,
			jamMasuk: '08.05.00',
			jamPulang: '14.35.00',
			lokasiMasuk: { latitude: -5.184414, longitude: 119.437608, accuracy: 12 },
			lokasiPulang: { latitude: -5.184414, longitude: 119.437608, accuracy: 10 }
		},
		{
			id: 'contoh-alpa-durasi',
			tanggal: tanggalWita(kerja2),
			tanggalLabel: tanggalLabelWita(kerja2),
			status: StatusPresensi.Alpa,
			jamMasuk: '13.30.00',
			jamPulang: '14.30.00',
			lokasiMasuk: { latitude: -5.184414, longitude: 119.437608, accuracy: 14 },
			lokasiPulang: { latitude: -5.184414, longitude: 119.437608, accuracy: 11 }
		},
		{
			id: 'contoh-sakit',
			tanggal: tanggalWita(kerja3),
			tanggalLabel: tanggalLabelWita(kerja3),
			status: StatusPresensi.Sakit,
			jamPengajuan: '08.05.00',
			bukti: { nama: 'surat-dokter.pdf', tipe: 'application/pdf', ukuran: 245000 }
		},
		{
			id: 'contoh-izin',
			tanggal: tanggalWita(kerja4),
			tanggalLabel: tanggalLabelWita(kerja4),
			status: StatusPresensi.Izin,
			jamPengajuan: '08.10.00',
			bukti: { nama: 'surat-izin.jpg', tipe: 'image/jpeg', ukuran: 180000 }
		}
	];
}

const dataContoh: RiwayatPresensi[] = buatDataContoh();

export const presensiState = $state<{ riwayat: RiwayatPresensi[]; siap: boolean }>({
	riwayat: [],
	siap: false
});

const statusValid = new Set<string>(Object.values(StatusPresensi));

function jamValid(nilai: unknown): boolean {
	return nilai === undefined || typeof nilai === 'string';
}

function lokasiValid(nilai: unknown): boolean {
	if (nilai === undefined) return true;
	if (typeof nilai !== 'object' || nilai === null) return false;

	const lokasi = nilai as Partial<LokasiPresensi>;
	return (
		typeof lokasi.latitude === 'number' &&
		typeof lokasi.longitude === 'number' &&
		typeof lokasi.accuracy === 'number'
	);
}

function buktiValid(nilai: unknown): boolean {
	if (nilai === undefined) return true;
	if (typeof nilai !== 'object' || nilai === null) return false;

	const bukti = nilai as Partial<BuktiPresensi>;
	return (
		typeof bukti.nama === 'string' &&
		typeof bukti.tipe === 'string' &&
		typeof bukti.ukuran === 'number'
	);
}

function normalisasiRiwayat(nilai: unknown): RiwayatPresensi[] {
	if (!Array.isArray(nilai)) return [];

	return nilai.filter((baris): baris is RiwayatPresensi => {
		if (typeof baris !== 'object' || baris === null) return false;

		const kandidat = baris as Partial<RiwayatPresensi>;
		return (
			typeof kandidat.id === 'string' &&
			typeof kandidat.tanggal === 'string' &&
			typeof kandidat.tanggalLabel === 'string' &&
			typeof kandidat.status === 'string' &&
			statusValid.has(kandidat.status) &&
			jamValid(kandidat.jamMasuk) &&
			jamValid(kandidat.jamPulang) &&
			jamValid(kandidat.jamPengajuan) &&
			lokasiValid(kandidat.lokasiMasuk) &&
			lokasiValid(kandidat.lokasiPulang) &&
			buktiValid(kandidat.bukti)
		);
	});
}

function buatId(): string {
	if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
		return crypto.randomUUID();
	}
	return `presensi-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function simpan(): void {
	if (!browser) return;

	try {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(presensiState.riwayat));
	} catch {
		return;
	}
}

export function muatPresensi(): void {
	if (!browser || presensiState.siap) return;

	try {
		const mentah = localStorage.getItem(STORAGE_KEY);
		if (mentah) {
			const hasil = normalisasiRiwayat(JSON.parse(mentah));
			presensiState.riwayat = hasil.length > 0 ? hasil : [...dataContoh];
		} else {
			presensiState.riwayat = [...dataContoh];
			simpan();
		}
	} catch {
		presensiState.riwayat = [...dataContoh];
	}

	presensiState.siap = true;
}

function cariBaris(kunci: string): RiwayatPresensi | undefined {
	return presensiState.riwayat.find((baris) => baris.tanggal === kunci);
}

function gantiBaris(entri: RiwayatPresensi): void {
	presensiState.riwayat = [
		entri,
		...presensiState.riwayat.filter((baris) => baris.tanggal !== entri.tanggal)
	];
	simpan();
}

export function catatPresensiMasuk(
	entri: { jam: string; lokasi: LokasiPresensi },
	date: Date = new Date()
): boolean {
	if (!browser) return false;
	if (statusJendelaPresensi(date) !== 'dibuka') return false;

	const tanggal = tanggalWita(date);
	if (cariBaris(tanggal)) return false;

	gantiBaris({
		id: buatId(),
		tanggal,
		tanggalLabel: tanggalLabelWita(date),
		status: StatusPresensi.PresensiMasuk,
		jamMasuk: entri.jam,
		lokasiMasuk: entri.lokasi
	});

	return true;
}

export function catatPresensiPulang(
	entri: { jam: string; lokasi: LokasiPresensi },
	date: Date = new Date()
): boolean {
	if (!browser) return false;
	if (statusJendelaPulang(date) !== 'dibuka') return false;

	const baris = cariBaris(tanggalWita(date));
	if (!baris || baris.status !== StatusPresensi.PresensiMasuk) return false;

	gantiBaris({
		...baris,
		status: StatusPresensi.PresensiPulang,
		jamPulang: entri.jam,
		lokasiPulang: entri.lokasi
	});

	return true;
}

export function catatIzinSakit(
	status: StatusPresensi.Izin | StatusPresensi.Sakit,
	bukti: BuktiPresensi,
	date: Date = new Date()
): boolean {
	if (!browser) return false;
	if (statusJendelaPresensi(date) !== 'dibuka') return false;

	const tanggal = tanggalWita(date);
	if (cariBaris(tanggal)) return false;

	gantiBaris({
		id: buatId(),
		tanggal,
		tanggalLabel: tanggalLabelWita(date),
		status,
		jamPengajuan: jamWita(date),
		bukti
	});

	return true;
}

export function finalisasiPresensiHariIni(date: Date = new Date()): void {
	if (!browser || !presensiState.siap) return;
	if (statusJendelaPresensi(date) !== 'ditutup') return;

	const kunci = tanggalWita(date);
	const baris = cariBaris(kunci);

	if (!baris) {
		gantiBaris({
			id: buatId(),
			tanggal: kunci,
			tanggalLabel: tanggalLabelWita(date),
			status: StatusPresensi.Alpa
		});
		return;
	}

	if (
		baris.status !== StatusPresensi.PresensiMasuk &&
		baris.status !== StatusPresensi.PresensiPulang
	) {
		return;
	}

	const durasi = durasiMenit(baris.jamMasuk, baris.jamPulang);
	const status =
		durasi !== null && durasi >= DURASI_MINIMAL_MENIT
			? StatusPresensi.Hadir
			: StatusPresensi.Alpa;

	gantiBaris({ ...baris, status });
}
