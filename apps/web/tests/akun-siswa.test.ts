import { describe, expect, test } from 'bun:test';
import {
	INITIAL_SISWA,
	PROGRAM_KEAHLIAN,
	SEMUA_PROGRAM
} from '../src/lib/features/admin/akun-siswa/constants.ts';
import { filterSiswa, findSiswaById } from '../src/lib/features/admin/akun-siswa/utils/siswa.ts';
import type { Siswa } from '../src/lib/features/admin/akun-siswa/types.ts';
import { isNamaKelas } from '../src/lib/utils/kelas.ts';

function namaSaja(siswaList: readonly Siswa[]): string[] {
	return siswaList.map((siswa) => siswa.nama);
}

describe('filter siswa', () => {
	test('menggabungkan pencarian nama dan filter program keahlian', () => {
		const hasil = filterSiswa(INITIAL_SISWA, 'rizky', 'Multimedia');

		expect(namaSaja(hasil)).toEqual(['Muhammad Rizky Pratama']);
	});

	test('pencarian nama tidak peka huruf besar kecil dan mengabaikan spasi tepi', () => {
		expect(namaSaja(filterSiswa(INITIAL_SISWA, '  SITI  ', SEMUA_PROGRAM))).toEqual([
			'Siti Nurhaliza Putri'
		]);
		expect(namaSaja(filterSiswa(INITIAL_SISWA, 'fadli', SEMUA_PROGRAM))).toEqual([
			'Andi Muhammad Fadli'
		]);
	});

	test('filter Semua menampilkan seluruh siswa dan program lain tetap menyaring', () => {
		expect(filterSiswa(INITIAL_SISWA, '', SEMUA_PROGRAM)).toHaveLength(INITIAL_SISWA.length);
		expect(namaSaja(filterSiswa(INITIAL_SISWA, '', 'Multimedia'))).toEqual([
			'Muhammad Rizky Pratama',
			'Dewi Lestari Anggraini'
		]);
	});

	test('pencarian yang tidak cocok menghasilkan daftar kosong', () => {
		expect(filterSiswa(INITIAL_SISWA, 'tidak-ada-nama-ini', SEMUA_PROGRAM)).toEqual([]);
		expect(filterSiswa(INITIAL_SISWA, 'siti', 'Multimedia')).toEqual([]);
	});

	test('tidak mengubah daftar sumber', () => {
		const daftar: Siswa[] = [
			{
				id: '3f6c1a2b-7d4e-4c8f-9a1b-2d3e4f5a6b7c',
				nama: 'Andi Muhammad Fadli',
				nis: '0051234501',
				programKeahlian: 'Teknik Komputer dan Jaringan',
				kelas: 'TKJ'
			},
			{
				id: '8a2d4c6e-1b3f-4e5a-8c7d-9e0f1a2b3c4d',
				nama: 'Siti Nurhaliza Putri',
				nis: '0051234502',
				programKeahlian: 'Rekayasa Perangkat Lunak',
				kelas: 'RPL'
			}
		];

		const hasil = filterSiswa(daftar, 'andi', SEMUA_PROGRAM);

		expect(hasil).not.toBe(daftar);
		expect(daftar).toHaveLength(2);
		expect(namaSaja(daftar)).toEqual(['Andi Muhammad Fadli', 'Siti Nurhaliza Putri']);
		expect(namaSaja(hasil)).toEqual(['Andi Muhammad Fadli']);
	});
});

describe('data dummy siswa', () => {
	test('setiap id berformat UUID v4 dan unik', () => {
		const polaUuidV4 = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
		const idUnik = new Set(INITIAL_SISWA.map((siswa) => siswa.id));

		for (const siswa of INITIAL_SISWA) {
			expect(polaUuidV4.test(siswa.id)).toBe(true);
		}
		expect(idUnik.size).toBe(INITIAL_SISWA.length);
	});

	test('setiap NIS unik dan tidak kosong', () => {
		const nisUnik = new Set(INITIAL_SISWA.map((siswa) => siswa.nis));

		expect(nisUnik.size).toBe(INITIAL_SISWA.length);
		for (const siswa of INITIAL_SISWA) {
			expect(siswa.nis.trim()).not.toBe('');
		}
	});

	test('seluruh program keahlian siswa termasuk daftar program yang tersedia', () => {
		for (const siswa of INITIAL_SISWA) {
			expect((PROGRAM_KEAHLIAN as readonly string[]).includes(siswa.programKeahlian)).toBe(true);
		}
	});

	test('seluruh kelas siswa memakai nama kelas yang tersedia', () => {
		for (const siswa of INITIAL_SISWA) {
			expect(isNamaKelas(siswa.kelas)).toBe(true);
		}
	});
});

describe('cari siswa berdasarkan id', () => {
	test('mengembalikan data siswa yang sesuai untuk id yang dikenal', () => {
		const siswa = findSiswaById(INITIAL_SISWA, '8a2d4c6e-1b3f-4e5a-8c7d-9e0f1a2b3c4d');

		expect(siswa?.nama).toBe('Siti Nurhaliza Putri');
		expect(siswa?.nis).toBe('0051234502');
		expect(siswa?.programKeahlian).toBe('Rekayasa Perangkat Lunak');
		expect(siswa?.kelas).toBe('RPL');
	});

	test('setiap siswa pada daftar dapat ditemukan melalui id-nya', () => {
		for (const siswa of INITIAL_SISWA) {
			expect(findSiswaById(INITIAL_SISWA, siswa.id)?.id).toBe(siswa.id);
		}
	});

	test('mengembalikan undefined untuk id yang tidak dikenal atau daftar kosong', () => {
		expect(findSiswaById(INITIAL_SISWA, 'id-tidak-ada')).toBeUndefined();
		expect(findSiswaById([], '8a2d4c6e-1b3f-4e5a-8c7d-9e0f1a2b3c4d')).toBeUndefined();
	});
});
