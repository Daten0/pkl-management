import { describe, expect, test } from 'bun:test';
import {
	INITIAL_GRUP_PKL,
	PROGRAM_KEAHLIAN,
	SEMUA_PROGRAM,
	SEMUA_STATUS
} from '../src/lib/features/admin/grup-pkl/constants.ts';
import type { GrupPkl } from '../src/lib/features/admin/grup-pkl/types.ts';
import {
	filterGrupPkl,
	hapusGrup,
	hitungRingkasanGrupPkl,
	ubahStatusGrup
} from '../src/lib/features/admin/grup-pkl/utils/grup_pkl.ts';

const ID_TELEKOM = 'c32d3091-26f9-492c-b700-aeea250b1a11';
const ID_SOLUSI = '5c7729e2-17f1-4ea4-818d-3c543d425ca6';
const ID_DIGITAL = '25e5ac4a-a5b3-4e15-8eb8-f0718717821a';
const ID_STUDIO = '3fd0f7f1-898e-4751-a616-ee184592ff96';
const ID_KAP = '68630e25-1abc-47c5-9dd2-be9c6facb84a';
const ID_DISKOMINFO = '2f2133d5-7cce-4c00-a96a-aa65067558fc';
const ID_PELINDO = '2732c8f3-710d-45e7-9db7-81596ab5171d';
const ID_RUMAH = 'e451f710-55d0-482d-9259-d2ddb3baab88';

function idSaja(grupList: readonly GrupPkl[]): string[] {
	return grupList.map((grup) => grup.id);
}

function salinData(): GrupPkl[] {
	return INITIAL_GRUP_PKL.map((grup) => ({ ...grup, anggota: [...grup.anggota] }));
}

describe('filter grup PKL', () => {
	test('mencocokkan UUID parsial maupun penuh tanpa peka huruf dan spasi tepi', () => {
		expect(idSaja(filterGrupPkl(INITIAL_GRUP_PKL, 'c32d3091', SEMUA_PROGRAM, SEMUA_STATUS))).toEqual([
			ID_TELEKOM
		]);
		expect(
			idSaja(
				filterGrupPkl(INITIAL_GRUP_PKL, '  C32D3091-26F9-492C  ', SEMUA_PROGRAM, SEMUA_STATUS)
			)
		).toEqual([ID_TELEKOM]);
		expect(
			idSaja(
				filterGrupPkl(
					INITIAL_GRUP_PKL,
					'5C7729E2-17F1-4EA4-818D-3C543D425CA6',
					SEMUA_PROGRAM,
					SEMUA_STATUS
				)
			)
		).toEqual([ID_SOLUSI]);
	});

	test('mencocokkan nama anggota sebagian, case-insensitive, dan mengabaikan spasi tepi', () => {
		expect(
			idSaja(
				filterGrupPkl(INITIAL_GRUP_PKL, '  AYU  ', SEMUA_PROGRAM, SEMUA_STATUS)
			)
		).toEqual([ID_DIGITAL, ID_RUMAH]);

		expect(
			idSaja(
				filterGrupPkl(INITIAL_GRUP_PKL, '  rizky ramadhan  ', SEMUA_PROGRAM, SEMUA_STATUS)
			)
		).toEqual([ID_SOLUSI, ID_STUDIO]);

		expect(
			idSaja(
				filterGrupPkl(INITIAL_GRUP_PKL, 'Muhammad Rizky', SEMUA_PROGRAM, SEMUA_STATUS)
			)
		).toEqual([ID_DIGITAL]);
	});

	test('menggabungkan pencarian, program keahlian, dan status dengan AND', () => {
		expect(
			idSaja(
				filterGrupPkl(
					INITIAL_GRUP_PKL,
					'Ayu',
					'Rekayasa Perangkat Lunak',
					'Belum Diverifikasi'
				)
			)
		).toEqual([ID_RUMAH]);

		expect(
			idSaja(
				filterGrupPkl(
					INITIAL_GRUP_PKL,
					'rizky',
					'Rekayasa Perangkat Lunak',
					'Sudah Diverifikasi'
				)
			)
		).toEqual([ID_DIGITAL]);

		expect(
			idSaja(
				filterGrupPkl(
					INITIAL_GRUP_PKL,
					'rizky',
					'Teknik Komputer dan Jaringan',
					SEMUA_STATUS
				)
			)
		).toEqual([ID_SOLUSI]);

		expect(
			idSaja(
				filterGrupPkl(
					INITIAL_GRUP_PKL,
					'',
					'Teknik Komputer dan Jaringan',
					'Sudah Diverifikasi'
				)
			)
		).toEqual([ID_TELEKOM, ID_PELINDO]);

		expect(
			idSaja(filterGrupPkl(INITIAL_GRUP_PKL, '', SEMUA_PROGRAM, 'Belum Diverifikasi'))
		).toEqual([ID_SOLUSI, ID_STUDIO, ID_DISKOMINFO, ID_RUMAH]);
	});

	test('pencarian tanpa hasil menghasilkan daftar kosong dan reset mengembalikan semua data', () => {
		const kosong = filterGrupPkl(
			INITIAL_GRUP_PKL,
			'tidak-ada-yang-cocok',
			SEMUA_PROGRAM,
			SEMUA_STATUS
		);
		expect(kosong).toEqual([]);

		expect(
			filterGrupPkl(INITIAL_GRUP_PKL, 'Ayu', 'Multimedia', SEMUA_STATUS)
		).toEqual([]);

		const setelahReset = filterGrupPkl(
			INITIAL_GRUP_PKL,
			'',
			SEMUA_PROGRAM,
			SEMUA_STATUS
		);
		expect(setelahReset).toHaveLength(INITIAL_GRUP_PKL.length);
	});

	test('tidak mengubah daftar sumber', () => {
		const sumber = salinData();
		const hasil = filterGrupPkl(sumber, 'Ayu', SEMUA_PROGRAM, SEMUA_STATUS);

		expect(hasil).not.toBe(sumber);
		expect(idSaja(hasil)).toEqual([ID_DIGITAL, ID_RUMAH]);
		expect(idSaja(sumber)).toEqual([
			ID_TELEKOM,
			ID_SOLUSI,
			ID_DIGITAL,
			ID_STUDIO,
			ID_KAP,
			ID_DISKOMINFO,
			ID_PELINDO,
			ID_RUMAH
		]);
		expect(sumber.find((grup) => grup.id === ID_SOLUSI)?.status).toBe('Belum Diverifikasi');
	});
});

describe('ubah status grup PKL', () => {
	test('verifikasi mengubah grup belum diverifikasi menjadi sudah diverifikasi', () => {
		const sumber = salinData();
		const hasil = ubahStatusGrup(sumber, ID_SOLUSI, 'Sudah Diverifikasi');

		expect(hasil).not.toBe(sumber);
		expect(hasil).toHaveLength(sumber.length);
		expect(hasil.find((grup) => grup.id === ID_SOLUSI)?.status).toBe('Sudah Diverifikasi');
		for (const grup of hasil) {
			if (grup.id === ID_SOLUSI) continue;
			expect(grup.status).toBe(sumber.find((asal) => asal.id === grup.id)?.status);
		}
		expect(sumber.find((grup) => grup.id === ID_SOLUSI)?.status).toBe('Belum Diverifikasi');
	});

	test('batal verifikasi mengubah grup sudah diverifikasi menjadi belum diverifikasi', () => {
		const sumber = salinData();
		const hasil = ubahStatusGrup(sumber, ID_DIGITAL, 'Belum Diverifikasi');

		expect(hasil).not.toBe(sumber);
		expect(hasil).toHaveLength(sumber.length);
		expect(hasil.find((grup) => grup.id === ID_DIGITAL)?.status).toBe('Belum Diverifikasi');
		for (const grup of hasil) {
			if (grup.id === ID_DIGITAL) continue;
			expect(grup.status).toBe(sumber.find((asal) => asal.id === grup.id)?.status);
		}
		expect(sumber.find((grup) => grup.id === ID_DIGITAL)?.status).toBe('Sudah Diverifikasi');
	});

	test('id yang tidak dikenal tidak mengubah status grup mana pun', () => {
		const sumber = salinData();
		const hasil = ubahStatusGrup(sumber, 'id-tidak-dikenal', 'Sudah Diverifikasi');

		expect(hasil).not.toBe(sumber);
		expect(hasil.map((grup) => grup.status)).toEqual(sumber.map((grup) => grup.status));
	});
});

describe('hapus grup PKL', () => {
	test('menghapus grup sudah diverifikasi tanpa mengubah data lain maupun sumber', () => {
		const sumber = salinData();
		const hasil = hapusGrup(sumber, ID_TELEKOM);

		expect(hasil).not.toBe(sumber);
		expect(hasil).toHaveLength(sumber.length - 1);
		expect(idSaja(hasil)).not.toContain(ID_TELEKOM);
		expect(idSaja(hasil)).toEqual([
			ID_SOLUSI,
			ID_DIGITAL,
			ID_STUDIO,
			ID_KAP,
			ID_DISKOMINFO,
			ID_PELINDO,
			ID_RUMAH
		]);
		expect(idSaja(sumber)).toContain(ID_TELEKOM);
		expect(sumber).toHaveLength(8);
	});

	test('menghapus grup belum diverifikasi tanpa mengubah data lain maupun sumber', () => {
		const sumber = salinData();
		const hasil = hapusGrup(sumber, ID_DISKOMINFO);

		expect(hasil).not.toBe(sumber);
		expect(hasil).toHaveLength(sumber.length - 1);
		expect(idSaja(hasil)).not.toContain(ID_DISKOMINFO);
		expect(sumber.find((grup) => grup.id === ID_DISKOMINFO)?.status).toBe('Belum Diverifikasi');
		expect(sumber).toHaveLength(8);
	});
});

describe('data dummy grup PKL', () => {
	test('berisi 8 grup dengan UUID v4 unik dan status campuran', () => {
		const polaUuidV4 = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
		const idUnik = new Set(INITIAL_GRUP_PKL.map((grup) => grup.id));
		const statusUnik = new Set(INITIAL_GRUP_PKL.map((grup) => grup.status));

		expect(INITIAL_GRUP_PKL).toHaveLength(8);
		expect(idUnik.size).toBe(8);
		for (const grup of INITIAL_GRUP_PKL) {
			expect(polaUuidV4.test(grup.id)).toBe(true);
			expect((PROGRAM_KEAHLIAN as readonly string[]).includes(grup.programKeahlian)).toBe(true);
			expect(grup.anggota.length).toBeGreaterThan(1);
		}
		expect(statusUnik.size).toBe(2);
	});
});

describe('ringkasan grup PKL', () => {
	test('menghitung total dan status dari seluruh data dummy', () => {
		expect(hitungRingkasanGrupPkl(INITIAL_GRUP_PKL)).toEqual({
			totalGrup: 8,
			sudahDiverifikasi: 4,
			belumDiverifikasi: 4
		});
	});

	test('daftar kosong menghasilkan nol untuk semua indikator', () => {
		expect(hitungRingkasanGrupPkl([])).toEqual({
			totalGrup: 0,
			sudahDiverifikasi: 0,
			belumDiverifikasi: 0
		});
	});

	test('perubahan status memindahkan hitungan tanpa mengubah total', () => {
		const setelahVerifikasi = ubahStatusGrup(
			INITIAL_GRUP_PKL,
			ID_DISKOMINFO,
			'Sudah Diverifikasi'
		);
		expect(hitungRingkasanGrupPkl(setelahVerifikasi)).toEqual({
			totalGrup: 8,
			sudahDiverifikasi: 5,
			belumDiverifikasi: 3
		});

		const setelahBatal = ubahStatusGrup(INITIAL_GRUP_PKL, ID_TELEKOM, 'Belum Diverifikasi');
		expect(hitungRingkasanGrupPkl(setelahBatal)).toEqual({
			totalGrup: 8,
			sudahDiverifikasi: 3,
			belumDiverifikasi: 5
		});
	});

	test('penghapusan menurunkan total dan status terkait', () => {
		const setelahHapusTerverifikasi = hapusGrup(INITIAL_GRUP_PKL, ID_TELEKOM);
		expect(hitungRingkasanGrupPkl(setelahHapusTerverifikasi)).toEqual({
			totalGrup: 7,
			sudahDiverifikasi: 3,
			belumDiverifikasi: 4
		});

		const setelahHapusBelum = hapusGrup(INITIAL_GRUP_PKL, ID_DISKOMINFO);
		expect(hitungRingkasanGrupPkl(setelahHapusBelum)).toEqual({
			totalGrup: 7,
			sudahDiverifikasi: 4,
			belumDiverifikasi: 3
		});
	});
});
