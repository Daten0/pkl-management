import type {
	MitraKontrak,
	MitraPerpanjangErrors,
	MitraPerpanjangResult,
	StatusKontrak
} from '../types.ts';

const POLA_TANGGAL_ISO = /^(\d{4})-(\d{2})-(\d{2})$/;
const NAMA_BULAN = [
	'Januari',
	'Februari',
	'Maret',
	'April',
	'Mei',
	'Juni',
	'Juli',
	'Agustus',
	'September',
	'Oktober',
	'November',
	'Desember'
] as const;
const NAMA_BULAN_SINGKAT = [
	'Jan',
	'Feb',
	'Mar',
	'Apr',
	'Mei',
	'Jun',
	'Jul',
	'Agu',
	'Sep',
	'Okt',
	'Nov',
	'Des'
] as const;

function padDua(value: number): string {
	return String(value).padStart(2, '0');
}

export function getHariIniIso(sekarang: Date = new Date()): string {
	return `${sekarang.getFullYear()}-${padDua(sekarang.getMonth() + 1)}-${padDua(sekarang.getDate())}`;
}

export function isTanggalIsoValid(value: string): boolean {
	const cocok = POLA_TANGGAL_ISO.exec(value);
	if (!cocok) return false;

	const tahun = Number(cocok[1]);
	const bulan = Number(cocok[2]);
	const hari = Number(cocok[3]);
	if (bulan < 1 || bulan > 12 || hari < 1 || hari > 31) return false;

	const tanggal = new Date(0);
	tanggal.setUTCHours(0, 0, 0, 0);
	tanggal.setUTCFullYear(tahun, bulan - 1, hari);

	return (
		tanggal.getUTCFullYear() === tahun &&
		tanggal.getUTCMonth() === bulan - 1 &&
		tanggal.getUTCDate() === hari
	);
}

export function formatTanggalIndonesia(value: string): string {
	if (!isTanggalIsoValid(value)) return value || '-';

	const [tahun, bulan, hari] = value.split('-').map(Number);
	return `${hari} ${NAMA_BULAN[bulan - 1]} ${tahun}`;
}

export function formatTanggalPendek(value: string): string {
	if (!isTanggalIsoValid(value)) return value || '-';

	const [tahun, bulan, hari] = value.split('-').map(Number);
	return `${hari} ${NAMA_BULAN_SINGKAT[bulan - 1]} ${tahun}`;
}

export function formatPeriodeKontrak(kontrak: MitraKontrak): string {
	return `${formatTanggalIndonesia(kontrak.mulai)} s.d. ${formatTanggalIndonesia(kontrak.berakhir)}`;
}

export function formatPeriodeKontrakPendek(kontrak: MitraKontrak): string {
	return `${formatTanggalPendek(kontrak.mulai)} s.d. ${formatTanggalPendek(kontrak.berakhir)}`;
}

export function statusKontrak(kontrak: MitraKontrak, hariIniIso: string): StatusKontrak {
	if (
		!isTanggalIsoValid(kontrak.mulai) ||
		!isTanggalIsoValid(kontrak.berakhir) ||
		!isTanggalIsoValid(hariIniIso)
	) {
		return 'Non-Aktif';
	}

	return kontrak.mulai <= hariIniIso && hariIniIso <= kontrak.berakhir ? 'Aktif' : 'Non-Aktif';
}

export function validasiRentangKontrak(
	mulai: string,
	berakhir: string
): { data: MitraKontrak | null; errors: MitraPerpanjangErrors } {
	const errors: MitraPerpanjangErrors = {};

	if (!mulai.trim()) {
		errors.kontrakMulai = 'Tanggal mulai kontrak wajib diisi.';
	} else if (!isTanggalIsoValid(mulai)) {
		errors.kontrakMulai = 'Tanggal mulai kontrak tidak valid.';
	}

	if (!berakhir.trim()) {
		errors.kontrakBerakhir = 'Tanggal berakhir kontrak wajib diisi.';
	} else if (!isTanggalIsoValid(berakhir)) {
		errors.kontrakBerakhir = 'Tanggal berakhir kontrak tidak valid.';
	}

	if (!errors.kontrakMulai && !errors.kontrakBerakhir && berakhir < mulai) {
		errors.kontrakBerakhir = 'Tanggal berakhir tidak boleh sebelum tanggal mulai.';
	}

	if (Object.keys(errors).length > 0) {
		return { data: null, errors };
	}

	return { data: { mulai, berakhir }, errors };
}

export function parsePerpanjangKontrak(
	values: { kontrakMulai: string; kontrakBerakhir: string },
	kontrakLama: MitraKontrak,
	hariIniIso: string
): MitraPerpanjangResult {
	const rentang = validasiRentangKontrak(values.kontrakMulai, values.kontrakBerakhir);
	const errors: MitraPerpanjangErrors = { ...rentang.errors };

	if (rentang.data) {
		if (rentang.data.berakhir <= kontrakLama.berakhir) {
			errors.kontrakBerakhir =
				'Tanggal berakhir baru harus setelah tanggal berakhir kontrak lama.';
		} else if (rentang.data.berakhir < hariIniIso) {
			errors.kontrakBerakhir = 'Tanggal berakhir baru tidak boleh sebelum hari ini.';
		}
	}

	if (Object.keys(errors).length > 0) {
		return { data: null, errors };
	}

	return { data: rentang.data, errors };
}

export function buatNomorMoU(mitra: { id: string; kontrak: MitraKontrak }): string {
	const tahun = isTanggalIsoValid(mitra.kontrak.mulai)
		? mitra.kontrak.mulai.slice(0, 4)
		: getHariIniIso().slice(0, 4);
	const kode = mitra.id.replace(/[^a-zA-Z0-9]/g, '').slice(-6).toUpperCase().padStart(6, '0');
	return `MoU/${kode}/SMKN6-MKS/${tahun}`;
}
