import type { IdUkuranKertas, PengaturanSurat, UkuranKertas } from './types.ts';

export const DAFTAR_UKURAN_KERTAS: readonly UkuranKertas[] = [
	{ id: 'A4', label: 'A4', lebarMm: 210, tinggiMm: 297 },
	{ id: 'F4', label: 'F4', lebarMm: 215, tinggiMm: 330 },
	{ id: 'F4_VARIAN', label: 'F4 varian', lebarMm: 210, tinggiMm: 330 }
];

export const UKURAN_KERTAS_AWAL: IdUkuranKertas = 'A4';

export const PENGATURAN_SURAT_AWAL: PengaturanSurat = {
	nomorUrutSurat: '1159',
	tahunPelajaran: { awal: '2025', akhir: '2026' },
	namaPenandatangan: 'LISDA KUSMAWATI, S.Pd, M.Si.',
	jabatanPenandatangan: 'Wakasek Hubin SMK Neg 6 Makassar',
	nipPenandatangan: '196906142007012022',
	ukuranKertas: UKURAN_KERTAS_AWAL,
	logoKiri: null,
	logoKanan: null,
	ttd: null
};

export function buatPengaturanAwal(): PengaturanSurat {
	return {
		...PENGATURAN_SURAT_AWAL,
		tahunPelajaran: { ...PENGATURAN_SURAT_AWAL.tahunPelajaran }
	};
}

export const IDENTITAS_SURAT = {
	prefixNomor: '421.5',
	kodeSekolahNomor: 'SMKN 6',
	kota: 'Makassar',
	pangkatPenandatangan: 'Pembina Tk. I'
} as const;

export const KOP_SURAT = {
	pemerintah: 'Pemerintah Provinsi Sulawesi Selatan',
	dinas: 'Dinas Pendidikan',
	sekolah: 'SMK Negeri 6 Makassar',
	alamat:
		'Jl. Andi Djemma No. 132 Telp. (0411) 854636 Fax. (0411) 854636 Makassar 90222',
	website: 'Website: www.smkn6mks.sch.id',
	email: 'Email: smk6makassar@yahoo.com'
} as const;
