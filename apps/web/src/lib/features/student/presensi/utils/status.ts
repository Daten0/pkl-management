import { StatusPresensi, type RiwayatPresensi } from '#lib/features/student/presensi/types.ts';
import {
	DURASI_MINIMAL_MENIT,
	durasiMenit,
	statusJendelaPresensi,
	tanggalWita
} from '#lib/features/student/presensi/utils/waktu.ts';

export function statusEfektif(
	baris: RiwayatPresensi,
	sekarang: Date = new Date()
): StatusPresensi {
	if (
		baris.status !== StatusPresensi.PresensiMasuk &&
		baris.status !== StatusPresensi.PresensiPulang
	) {
		return baris.status;
	}

	const hariIni = baris.tanggal === tanggalWita(sekarang);
	const jendela = statusJendelaPresensi(sekarang);
	if (hariIni && (jendela === 'belum_dibuka' || jendela === 'dibuka')) {
		return baris.status;
	}

	const durasi = durasiMenit(baris.jamMasuk, baris.jamPulang);
	return durasi !== null && durasi >= DURASI_MINIMAL_MENIT
		? StatusPresensi.Hadir
		: StatusPresensi.Alpa;
}
