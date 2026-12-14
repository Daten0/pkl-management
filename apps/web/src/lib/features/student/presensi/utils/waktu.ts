export const ZONA_WAKTU_WITA = 'Asia/Makassar';
export const JAM_BUKA_PRESENSI = '08.00 WITA';
export const JAM_BUKA_PULANG = '14.30 WITA';
export const JAM_BATAS_PRESENSI = '15.00 WITA';
export const JAM_KERJA = '08.00-15.00 WITA';
export const DURASI_MINIMAL_MENIT = 120;

export type JendelaPresensi = 'belum_dibuka' | 'dibuka' | 'ditutup' | 'hari_libur';

const formatterTanggalKey = new Intl.DateTimeFormat('en-CA', {
	timeZone: ZONA_WAKTU_WITA,
	year: 'numeric',
	month: '2-digit',
	day: '2-digit'
});

const formatterTanggalLabel = new Intl.DateTimeFormat('id-ID', {
	timeZone: ZONA_WAKTU_WITA,
	weekday: 'long',
	day: 'numeric',
	month: 'long',
	year: 'numeric'
});

const formatterHari = new Intl.DateTimeFormat('en-US', {
	timeZone: ZONA_WAKTU_WITA,
	weekday: 'short'
});

const formatterJam = new Intl.DateTimeFormat('id-ID', {
	timeZone: ZONA_WAKTU_WITA,
	hour: '2-digit',
	minute: '2-digit',
	second: '2-digit',
	hourCycle: 'h23'
});

const formatterMenit = new Intl.DateTimeFormat('en-GB', {
	timeZone: ZONA_WAKTU_WITA,
	hour: '2-digit',
	minute: '2-digit',
	hourCycle: 'h23'
});

function ambilBagian(format: Intl.DateTimeFormat, date: Date) {
	return Object.fromEntries(format.formatToParts(date).map((bagian) => [bagian.type, bagian.value]));
}

export function tanggalWita(date: Date = new Date()): string {
	const bagian = ambilBagian(formatterTanggalKey, date);
	return `${bagian.year}-${bagian.month}-${bagian.day}`;
}

export function tanggalLabelWita(date: Date = new Date()): string {
	return formatterTanggalLabel.format(date);
}

export function jamWita(date: Date = new Date()): string {
	return formatterJam.format(date);
}

export function menitWita(date: Date = new Date()): number {
	const bagian = ambilBagian(formatterMenit, date);
	return Number(bagian.hour ?? 0) * 60 + Number(bagian.minute ?? 0);
}

// Single seam for a future holiday-calendar API.
export function hariKerjaWita(date: Date = new Date()): boolean {
	const hari = formatterHari.format(date);
	return hari !== 'Sat' && hari !== 'Sun';
}

export function statusJendelaPresensi(date: Date = new Date()): JendelaPresensi {
	if (!hariKerjaWita(date)) return 'hari_libur';

	const menit = menitWita(date);

	if (menit < 8 * 60) return 'belum_dibuka';
	if (menit >= 15 * 60) return 'ditutup';
	return 'dibuka';
}

export function statusJendelaPulang(date: Date = new Date()): JendelaPresensi {
	if (!hariKerjaWita(date)) return 'hari_libur';

	const menit = menitWita(date);

	if (menit < 14 * 60 + 30) return 'belum_dibuka';
	if (menit >= 15 * 60) return 'ditutup';
	return 'dibuka';
}

export function parseJamMenit(jam: string): number | null {
	const cocok = /^(\d{2})\.(\d{2})(?:\.(\d{2}))?$/.exec(jam.trim());
	if (!cocok) return null;

	const jamAngka = Number(cocok[1]);
	const menitAngka = Number(cocok[2]);

	if (jamAngka > 23 || menitAngka > 59) return null;
	return jamAngka * 60 + menitAngka;
}

export function durasiMenit(jamMasuk?: string, jamPulang?: string): number | null {
	if (!jamMasuk || !jamPulang) return null;

	const masuk = parseJamMenit(jamMasuk);
	const pulang = parseJamMenit(jamPulang);

	if (masuk === null || pulang === null) return null;
	return pulang - masuk;
}

export function formatDurasi(menit: number): string {
	const jam = Math.floor(menit / 60);
	const sisa = menit % 60;

	if (jam === 0) return `${sisa} menit`;
	if (sisa === 0) return `${jam} jam`;
	return `${jam} jam ${sisa} menit`;
}
