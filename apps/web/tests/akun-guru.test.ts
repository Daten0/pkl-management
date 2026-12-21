import { describe, expect, test } from 'bun:test';
import {
	INITIAL_GURU,
	PROGRAM_KEAHLIAN,
	SEMUA_PROGRAM
} from '../src/lib/features/admin/akun-guru/constants.ts';
import { filterGuru } from '../src/lib/features/admin/akun-guru/utils/guru.ts';
import type { Guru } from '../src/lib/features/admin/akun-guru/types.ts';

function namaSaja(guruList: readonly Guru[]): string[] {
	return guruList.map((guru) => guru.nama);
}

describe('filter guru', () => {
	test('guru dengan beberapa program cocok pada setiap program yang diampu', () => {
		for (const program of [
			'Rekayasa Perangkat Lunak',
			'Teknik Komputer dan Jaringan'
		] as const) {
			expect(namaSaja(filterGuru(INITIAL_GURU, '', program))).toContain('Dewi Kartika Sari');
		}

		for (const program of [
			'Desain Komunikasi Visual',
			'Multimedia'
		] as const) {
			expect(namaSaja(filterGuru(INITIAL_GURU, '', program))).toContain('Rina Marlina');
		}

		for (const program of [
			'Teknik Komputer dan Jaringan',
			'Rekayasa Perangkat Lunak',
			'Multimedia'
		] as const) {
			expect(namaSaja(filterGuru(INITIAL_GURU, '', program))).toContain('Yusuf Maulana');
		}
	});

	test('menggabungkan pencarian nama dan filter program keahlian', () => {
		expect(namaSaja(filterGuru(INITIAL_GURU, 'dewi', 'Teknik Komputer dan Jaringan'))).toEqual([
			'Dewi Kartika Sari'
		]);
		expect(namaSaja(filterGuru(INITIAL_GURU, 'yusuf', 'Multimedia'))).toEqual(['Yusuf Maulana']);
		expect(namaSaja(filterGuru(INITIAL_GURU, 'rina', 'Multimedia'))).toEqual(['Rina Marlina']);
		expect(filterGuru(INITIAL_GURU, 'dewi', 'Multimedia')).toEqual([]);
	});

	test('pencarian nama tidak peka huruf besar kecil dan mengabaikan spasi tepi', () => {
		expect(namaSaja(filterGuru(INITIAL_GURU, '  DEWI  ', SEMUA_PROGRAM))).toEqual([
			'Dewi Kartika Sari'
		]);
		expect(namaSaja(filterGuru(INITIAL_GURU, '  bAmBaNg  ', SEMUA_PROGRAM))).toEqual([
			'Bambang Sutrisno'
		]);
		expect(namaSaja(filterGuru(INITIAL_GURU, 'kartika', SEMUA_PROGRAM))).toEqual([
			'Dewi Kartika Sari'
		]);
		expect(filterGuru(INITIAL_GURU, '   ', SEMUA_PROGRAM)).toHaveLength(INITIAL_GURU.length);
	});

	test('filter Semua menampilkan seluruh guru dan program lain menyaring sesuai anggota program', () => {
		expect(filterGuru(INITIAL_GURU, '', SEMUA_PROGRAM)).toHaveLength(INITIAL_GURU.length);

		expect(namaSaja(filterGuru(INITIAL_GURU, '', 'Teknik Komputer dan Jaringan'))).toEqual([
			'Bambang Sutrisno',
			'Dewi Kartika Sari',
			'Yusuf Maulana',
			'Rudi Hartono'
		]);
		expect(namaSaja(filterGuru(INITIAL_GURU, '', 'Rekayasa Perangkat Lunak'))).toEqual([
			'Dewi Kartika Sari',
			'Lestari Handayani',
			'Yusuf Maulana',
			'Taufik Hidayat'
		]);
		expect(namaSaja(filterGuru(INITIAL_GURU, '', 'Multimedia'))).toEqual([
			'Hendra Wijaya',
			'Rina Marlina',
			'Yusuf Maulana',
			'Nurul Hidayah'
		]);
		expect(namaSaja(filterGuru(INITIAL_GURU, '', 'Desain Komunikasi Visual'))).toEqual([
			'Rina Marlina',
			'Fitriani Rahma'
		]);
		expect(namaSaja(filterGuru(INITIAL_GURU, '', 'Akuntansi dan Keuangan Lembaga'))).toEqual([
			'Agus Salim',
			'Siti Aminah'
		]);
	});

	test('pencarian yang tidak cocok menghasilkan daftar kosong', () => {
		expect(filterGuru(INITIAL_GURU, 'tidak-ada-nama-ini', SEMUA_PROGRAM)).toEqual([]);
		expect(filterGuru(INITIAL_GURU, 'bambang', 'Multimedia')).toEqual([]);
		expect(filterGuru(INITIAL_GURU, 'bambang', 'Rekayasa Perangkat Lunak')).toEqual([]);
	});

	test('hasil filter tidak mengandung duplikat', () => {
		for (const program of PROGRAM_KEAHLIAN) {
			const hasil = filterGuru(INITIAL_GURU, '', program);
			const ids = new Set(hasil.map((guru) => guru.id));

			expect(ids.size).toBe(hasil.length);
			expect(hasil.every((guru) => guru.programKeahlian.includes(program))).toBe(true);
		}

		const yusuf = filterGuru(INITIAL_GURU, 'yusuf', SEMUA_PROGRAM);
		expect(yusuf.map((guru) => guru.nama)).toEqual(['Yusuf Maulana']);

		const tercari = filterGuru(INITIAL_GURU, 'a', SEMUA_PROGRAM);
		expect(new Set(tercari.map((guru) => guru.id)).size).toBe(tercari.length);
	});

	test('tidak mengubah daftar sumber', () => {
		const daftar: Guru[] = [
			{
				id: '6b1e4f2a-8c3d-4a7b-9e5f-1d2c3b4a5e6f',
				nama: 'Bambang Sutrisno',
				nip: '198504122010011001',
				programKeahlian: ['Teknik Komputer dan Jaringan']
			},
			{
				id: 'a7c2e9d4-3f1b-4b6c-8d2e-5f7a9c1b3d4e',
				nama: 'Dewi Kartika Sari',
				nip: '198706232011012002',
				programKeahlian: ['Rekayasa Perangkat Lunak', 'Teknik Komputer dan Jaringan']
			}
		];

		const hasil = filterGuru(daftar, 'bambang', SEMUA_PROGRAM);

		expect(hasil).not.toBe(daftar);
		expect(hasil).toHaveLength(1);
		expect(daftar).toHaveLength(2);
		expect(namaSaja(daftar)).toEqual(['Bambang Sutrisno', 'Dewi Kartika Sari']);
		expect(namaSaja(hasil)).toEqual(['Bambang Sutrisno']);
		expect(daftar[1].programKeahlian).toEqual([
			'Rekayasa Perangkat Lunak',
			'Teknik Komputer dan Jaringan'
		]);

		expect(filterGuru(daftar, '', 'Multimedia')).toEqual([]);
		expect(daftar).toHaveLength(2);
	});
});

describe('data dummy guru', () => {
	test('setiap id berformat UUID v4 dan unik', () => {
		const polaUuidV4 = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
		const idUnik = new Set(INITIAL_GURU.map((guru) => guru.id));

		for (const guru of INITIAL_GURU) {
			expect(polaUuidV4.test(guru.id)).toBe(true);
		}
		expect(idUnik.size).toBe(INITIAL_GURU.length);
	});

	test('setiap NIP unik, terdiri dari 18 digit, dan tidak kosong', () => {
		const nipUnik = new Set(INITIAL_GURU.map((guru) => guru.nip));

		expect(nipUnik.size).toBe(INITIAL_GURU.length);
		for (const guru of INITIAL_GURU) {
			expect(guru.nip).toMatch(/^\d{18}$/);
		}
	});

	test('setiap guru memiliki setidaknya satu program keahlian yang valid', () => {
		for (const guru of INITIAL_GURU) {
			expect(guru.programKeahlian.length).toBeGreaterThanOrEqual(1);

			for (const program of guru.programKeahlian) {
				expect((PROGRAM_KEAHLIAN as readonly string[]).includes(program)).toBe(true);
			}
		}
	});

	test('jumlah data guru berada antara 10 sampai 12 dan minimal dua guru mengampu lebih dari satu program', () => {
		expect(INITIAL_GURU.length).toBeGreaterThanOrEqual(10);
		expect(INITIAL_GURU.length).toBeLessThanOrEqual(12);

		const guruMultiProgram = INITIAL_GURU.filter(
			(guru) => guru.programKeahlian.length > 1
		);

		expect(guruMultiProgram.length).toBeGreaterThanOrEqual(2);
		expect(namaSaja(guruMultiProgram)).toEqual([
			'Dewi Kartika Sari',
			'Rina Marlina',
			'Yusuf Maulana'
		]);
	});
});
