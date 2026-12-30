import { describe, expect, test } from 'bun:test';
import { NAMA_KELAS, formatKelas, isNamaKelas } from '../src/lib/utils/kelas.ts';

describe('kelas XII', () => {
	test('seluruh nama kelas diformat dengan tingkat XII', () => {
		for (const nama of NAMA_KELAS) {
			expect(formatKelas(nama)).toBe(`XII ${nama}`);
		}
	});

	test('guard hanya menerima nama kelas yang tersedia', () => {
		for (const nama of NAMA_KELAS) {
			expect(isNamaKelas(nama)).toBe(true);
		}

		for (const nilai of ['', 'XII DKV', 'XII DKV 1', 'XI RPL 1', 'X RPL 1', 'dkv', 'AN']) {
			expect(isNamaKelas(nilai)).toBe(false);
		}
	});
});
