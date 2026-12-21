import { SEMUA_PROGRAM } from '../constants.ts';
import type { FilterProgram, Guru } from '../types.ts';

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
