import { SEMUA_PROGRAM, SEMUA_STATUS } from '../constants.ts';
import type {
	FilterProgram,
	FilterStatus,
	GrupPkl,
	GrupPklRingkasan,
	StatusGrup
} from '../types.ts';

export function hitungRingkasanGrupPkl(grupList: readonly GrupPkl[]): GrupPklRingkasan {
	let sudahDiverifikasi = 0;

	for (const grup of grupList) {
		if (grup.status === 'Sudah Diverifikasi') {
			sudahDiverifikasi += 1;
		}
	}

	return {
		totalGrup: grupList.length,
		sudahDiverifikasi,
		belumDiverifikasi: grupList.length - sudahDiverifikasi
	};
}

export function filterGrupPkl(
	grupList: readonly GrupPkl[],
	query: string,
	program: FilterProgram,
	status: FilterStatus
): GrupPkl[] {
	const normalizedQuery = query.trim().toLowerCase();

	return grupList.filter((grup) => {
		if (program !== SEMUA_PROGRAM && grup.programKeahlian !== program) {
			return false;
		}

		if (status !== SEMUA_STATUS && grup.status !== status) {
			return false;
		}

		if (!normalizedQuery) {
			return true;
		}

		const cocokId = grup.id.toLowerCase().includes(normalizedQuery);
		const cocokAnggota = grup.anggota.some((nama) =>
			nama.toLowerCase().includes(normalizedQuery)
		);

		return cocokId || cocokAnggota;
	});
}

export function ubahStatusGrup(
	grupList: readonly GrupPkl[],
	id: string,
	status: StatusGrup
): GrupPkl[] {
	return grupList.map((grup) => (grup.id === id ? { ...grup, status } : grup));
}

export function hapusGrup(grupList: readonly GrupPkl[], id: string): GrupPkl[] {
	return grupList.filter((grup) => grup.id !== id);
}
