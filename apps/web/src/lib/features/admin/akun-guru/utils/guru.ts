import { SEMUA_PROGRAM } from '../constants.ts';
import type { ProgramKeahlian } from '../constants.ts';
import type { FilterProgram, Guru } from '../types.ts';

// NIP pada data guru berformat 18 digit angka tanpa pemisah.
const POLA_NIP = /^\d{18}$/;

export function filterGuru(
	guruList: readonly Guru[],
	query: string,
	program: FilterProgram
): Guru[] {
	const normalizedQuery = query.trim().toLowerCase();

	return guruList.filter((guru) => {
		if (program !== SEMUA_PROGRAM && !guru.programKeahlian.includes(program)) {
			return false;
		}

		if (normalizedQuery && !guru.nama.toLowerCase().includes(normalizedQuery)) {
			return false;
		}

		return true;
	});
}

export function findGuruById(guruList: readonly Guru[], id: string): Guru | undefined {
	return guruList.find((guru) => guru.id === id);
}

export function isValidNip(nilai: string): boolean {
	return POLA_NIP.test(nilai);
}

export function toggleProgramKeahlian(
	selected: readonly ProgramKeahlian[],
	program: ProgramKeahlian
): ProgramKeahlian[] {
	if (selected.includes(program)) {
		return selected.filter((item) => item !== program);
	}

	return [...selected, program];
}
