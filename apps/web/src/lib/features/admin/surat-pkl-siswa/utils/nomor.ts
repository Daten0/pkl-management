import { IDENTITAS_SURAT } from '../constants.ts';
import type { PengaturanSurat, TahunPelajaran } from '../types.ts';

const PLACEHOLDER = '...';

const ANGKA_ROMAWI = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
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
];

function isiAtauPlaceholder(nilai: string): string {
	return nilai.trim() || PLACEHOLDER;
}

export function bulanRomawi(bulan: number): string {
	if (!Number.isInteger(bulan) || bulan < 1 || bulan > 12) return PLACEHOLDER;
	return ANGKA_ROMAWI[bulan - 1] ?? PLACEHOLDER;
}

export function formatNomorSurat(
	pengaturan: Pick<PengaturanSurat, 'nomorUrutSurat'>,
	tanggal?: Date | null
): string {
	const bulan = tanggal ? bulanRomawi(tanggal.getMonth() + 1) : PLACEHOLDER;
	const tahun = tanggal ? String(tanggal.getFullYear()) : PLACEHOLDER;

	return `${IDENTITAS_SURAT.prefixNomor} / ${isiAtauPlaceholder(pengaturan.nomorUrutSurat)} / ${IDENTITAS_SURAT.kodeSekolahNomor} / ${bulan} /${tahun}`;
}

export function formatTanggalSurat(tanggal?: Date | null): string {
	if (!tanggal) return PLACEHOLDER;

	const namaBulan = NAMA_BULAN[tanggal.getMonth()] ?? PLACEHOLDER;
	return `${tanggal.getDate()} ${namaBulan} ${tanggal.getFullYear()}`;
}

export function formatTahunPelajaran(tahun: TahunPelajaran): string {
	return `${isiAtauPlaceholder(tahun.awal)}/${isiAtauPlaceholder(tahun.akhir)}`;
}
