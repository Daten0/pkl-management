import { describe, expect, test } from 'bun:test';
import {
	DAFTAR_UKURAN_KERTAS,
	PENGATURAN_SURAT_AWAL
} from '../src/lib/features/admin/surat-pkl-siswa/constants.ts';
import { UKURAN_MAKS_GAMBAR, validasiGambar } from '../src/lib/features/admin/surat-pkl-siswa/utils/gambar.ts';
import { cariUkuranKertas, formatUkuranKertas } from '../src/lib/features/admin/surat-pkl-siswa/utils/kertas.ts';
import {
	bulanRomawi,
	formatNomorSurat,
	formatTahunPelajaran,
	formatTanggalSurat
} from '../src/lib/features/admin/surat-pkl-siswa/utils/nomor.ts';
import { validasiAngka, validasiWajib } from '../src/lib/features/admin/surat-pkl-siswa/utils/validasi.ts';

describe('format nomor surat', () => {
	test('menyusun nomor sesuai template dari tanggal terbit', () => {
		expect(
			formatNomorSurat(PENGATURAN_SURAT_AWAL, new Date(2027, 0, 5))
		).toBe('421.5 / 1159 / SMKN 6 / I /2027');
	});

	test('mengubah bulan dan tahun mengikuti tanggal', () => {
		expect(
			formatNomorSurat({ nomorUrutSurat: '2048' }, new Date(2026, 11, 28))
		).toBe('421.5 / 2048 / SMKN 6 / XII /2026');
	});

	test('memakai placeholder untuk nomor urut atau tanggal yang belum tersedia', () => {
		expect(formatNomorSurat({ nomorUrutSurat: ' ' }, new Date(2027, 0, 5))).toBe(
			'421.5 / ... / SMKN 6 / I /2027'
		);
		expect(formatNomorSurat({ nomorUrutSurat: '1159' }, null)).toBe(
			'421.5 / 1159 / SMKN 6 / ... /...'
		);
	});
});

describe('bulan Romawi dan tanggal surat', () => {
	test('memetakan bulan ke angka Romawi', () => {
		expect(bulanRomawi(1)).toBe('I');
		expect(bulanRomawi(10)).toBe('X');
		expect(bulanRomawi(12)).toBe('XII');
		expect(bulanRomawi(0)).toBe('...');
		expect(bulanRomawi(13)).toBe('...');
	});

	test('memformat tanggal surat dengan nama bulan Indonesia', () => {
		expect(formatTanggalSurat(new Date(2027, 0, 5))).toBe('5 Januari 2027');
		expect(formatTanggalSurat(new Date(2026, 11, 28))).toBe('28 Desember 2026');
		expect(formatTanggalSurat(null)).toBe('...');
	});
});

describe('nilai awal penandatangan', () => {
	test('menyimpan nama, jabatan, dan NIP sebagai pengaturan', () => {
		expect(PENGATURAN_SURAT_AWAL.namaPenandatangan).toBe('LISDA KUSMAWATI, S.Pd, M.Si.');
		expect(PENGATURAN_SURAT_AWAL.jabatanPenandatangan).toBe('Wakasek Hubin SMK Neg 6 Makassar');
		expect(PENGATURAN_SURAT_AWAL.nipPenandatangan).toBe('196906142007012022');
	});
});

describe('format tahun pelajaran', () => {
	test('menggabungkan tahun awal dan akhir', () => {
		expect(formatTahunPelajaran({ awal: '2025', akhir: '2026' })).toBe('2025/2026');
	});

	test('memakai placeholder untuk tahun yang kosong', () => {
		expect(formatTahunPelajaran({ awal: '', akhir: '2027' })).toBe('.../2027');
	});
});

describe('ukuran kertas', () => {
	test('menyediakan A4, F4, dan F4 varian dengan dimensi yang sesuai', () => {
		expect(DAFTAR_UKURAN_KERTAS.map((ukuran) => [ukuran.id, ukuran.lebarMm, ukuran.tinggiMm])).toEqual([
			['A4', 210, 297],
			['F4', 215, 330],
			['F4_VARIAN', 210, 330]
		]);
	});

	test('memakai A4 sebagai ukuran awal', () => {
		expect(PENGATURAN_SURAT_AWAL.ukuranKertas).toBe('A4');
		expect(cariUkuranKertas('A4').tinggiMm).toBe(297);
	});

	test('memformat label ukuran beserta dimensinya', () => {
		expect(formatUkuranKertas('A4')).toBe('A4 · 210 × 297 mm');
		expect(formatUkuranKertas('F4')).toBe('F4 · 215 × 330 mm');
		expect(formatUkuranKertas('F4_VARIAN')).toBe('F4 varian · 210 × 330 mm');
	});
});

describe('validasi teks pengaturan', () => {
	test('mewajibkan nilai yang tidak kosong', () => {
		expect(validasiWajib('Nama penandatangan', '   ')).toBe('Nama penandatangan wajib diisi.');
		expect(validasiWajib('Nama penandatangan', 'Budi')).toBe('');
	});

	test('meminta angka untuk nomor urut dan NIP', () => {
		expect(validasiAngka('Nomor urut surat', '')).toBe('Nomor urut surat wajib diisi.');
		expect(validasiAngka('NIP penandatangan', '1969a')).toBe(
			'NIP penandatangan harus berupa angka.'
		);
		expect(validasiAngka('NIP penandatangan', ' 196906142007012022 ')).toBe('');
	});

	test('mewajibkan jabatan penandatangan', () => {
		expect(validasiWajib('Jabatan penandatangan', '')).toBe('Jabatan penandatangan wajib diisi.');
	});
});

describe('validasi gambar', () => {
	test('menerima JPG dan PNG dalam batas ukuran', () => {
		expect(validasiGambar({ type: 'image/jpeg', size: 1024 })).toBe('');
		expect(validasiGambar({ type: 'image/png', size: UKURAN_MAKS_GAMBAR })).toBe('');
	});

	test('menolak tipe berkas selain JPG dan PNG', () => {
		expect(validasiGambar({ type: 'image/webp', size: 1024 })).toBe(
			'Format berkas harus JPG atau PNG.'
		);
		expect(validasiGambar({ type: 'application/pdf', size: 1024 })).toBe(
			'Format berkas harus JPG atau PNG.'
		);
	});

	test('menolak berkas kosong dan berkas di atas 2 MB', () => {
		expect(validasiGambar({ type: 'image/png', size: 0 })).toBe('Berkas gambar kosong.');
		expect(validasiGambar({ type: 'image/png', size: UKURAN_MAKS_GAMBAR + 1 })).toBe(
			'Ukuran berkas maksimal 2 MB.'
		);
	});
});
