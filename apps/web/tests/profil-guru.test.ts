import { describe, expect, test } from 'bun:test';
import type { ProgramKeahlian } from '../src/lib/features/teacher/profil/constants.ts';
import { isValidNip, toggleProgramKeahlian } from '../src/lib/features/teacher/profil/utils/profil.ts';

describe('validasi NIP profil guru', () => {
	test('menerima NIP yang terdiri dari 18 digit angka', () => {
		expect(isValidNip('198504122010011001')).toBe(true);
		expect(isValidNip('199105192015011007')).toBe(true);
	});

	test('menolak NIP kosong, salah panjang, atau mengandung non-angka', () => {
		expect(isValidNip('')).toBe(false);
		expect(isValidNip('19850412201001100')).toBe(false);
		expect(isValidNip('1985041220100110011')).toBe(false);
		expect(isValidNip('19850412201001100a')).toBe(false);
		expect(isValidNip('1985-0412-2010-011-001')).toBe(false);
		expect(isValidNip(' 198504122010011001 ')).toBe(false);
	});
});

describe('toggle program keahlian profil guru', () => {
	test('menambah program baru dan menghapus program terpilih', () => {
		expect(toggleProgramKeahlian(['Rekayasa Perangkat Lunak'], 'Multimedia')).toEqual([
			'Rekayasa Perangkat Lunak',
			'Multimedia'
		]);
		expect(
			toggleProgramKeahlian(
				['Rekayasa Perangkat Lunak', 'Teknik Komputer dan Jaringan'],
				'Rekayasa Perangkat Lunak'
			)
		).toEqual(['Teknik Komputer dan Jaringan']);
	});

	test('bisa menghasilkan daftar kosong agar ditolak oleh UI', () => {
		expect(toggleProgramKeahlian(['Multimedia'], 'Multimedia')).toEqual([]);
	});

	test('tidak mengubah daftar sumber', () => {
		const sumber: ProgramKeahlian[] = ['Rekayasa Perangkat Lunak', 'Multimedia'];
		const hasilTambah = toggleProgramKeahlian(sumber, 'Akuntansi dan Keuangan Lembaga');
		const hasilHapus = toggleProgramKeahlian(sumber, 'Multimedia');

		expect(hasilTambah).toEqual([
			'Rekayasa Perangkat Lunak',
			'Multimedia',
			'Akuntansi dan Keuangan Lembaga'
		]);
		expect(hasilHapus).toEqual(['Rekayasa Perangkat Lunak']);
		expect(sumber).toEqual(['Rekayasa Perangkat Lunak', 'Multimedia']);
	});
});
