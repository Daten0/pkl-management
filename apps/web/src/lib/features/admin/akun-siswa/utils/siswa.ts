import { SEMUA_PROGRAM } from '../constants.ts';
import type { FilterProgram, Siswa } from '../types.ts';

export function filterSiswa(
	siswaList: readonly Siswa[],
	query: string,
	program: FilterProgram
): Siswa[] {
	const normalizedQuery = query.trim().toLowerCase();

	return siswaList.filter((siswa) => {
		if (program !== SEMUA_PROGRAM && siswa.programKeahlian !== program) {
			return false;
		}

		if (normalizedQuery && !siswa.nama.toLowerCase().includes(normalizedQuery)) {
			return false;
		}

		return true;
	});
}

export function findSiswaById(siswaList: readonly Siswa[], id: string): Siswa | undefined {
	return siswaList.find((siswa) => siswa.id === id);
}
