import { INITIAL_GURU } from '#lib/features/admin/akun-guru/index.ts';
import { INITIAL_SISWA } from '#lib/features/admin/akun-siswa/index.ts';
import { INITIAL_MITRA } from '#lib/features/admin/mitra-lokasi/index.ts';
import { INITIAL_GRUP_PKL } from '../constants.ts';
import type {
	BuatGrupPklInput,
	GrupPkl,
	HasilPerubahanGrup,
	OpsiGrupPkl
} from '../types.ts';
import * as domain from '../utils/grup_pkl.ts';

export const OPSI_GRUP_PKL: OpsiGrupPkl = {
	mitraList: INITIAL_MITRA,
	siswaList: INITIAL_SISWA,
	guruList: INITIAL_GURU
};

function salinGrupPkl(grup: GrupPkl): GrupPkl {
	return {
		...grup,
		anggotaIds: [...grup.anggotaIds],
		mentor: { ...grup.mentor }
	};
}

export const grupPklStore = $state<{ daftar: GrupPkl[] }>({
	daftar: INITIAL_GRUP_PKL.map(salinGrupPkl)
});

export function tambahGrupPkl(input: BuatGrupPklInput): GrupPkl {
	const grupBaru = domain.buatGrupPkl(input, OPSI_GRUP_PKL);
	grupPklStore.daftar = [grupBaru, ...grupPklStore.daftar];
	return grupBaru;
}

export function hapusGrupPkl(id: string): void {
	grupPklStore.daftar = domain.hapusGrup(grupPklStore.daftar, id);
}

export function pilihGuruPembimbing(id: string, guruId: string): HasilPerubahanGrup {
	const hasil = domain.pilihGuruPembimbing(
		grupPklStore.daftar,
		id,
		guruId,
		OPSI_GRUP_PKL.guruList
	);
	if (hasil.data) {
		grupPklStore.daftar = hasil.data;
	}
	return hasil;
}

export function verifikasiGrupPkl(id: string): HasilPerubahanGrup {
	const hasil = domain.verifikasiGrupPkl(grupPklStore.daftar, id, OPSI_GRUP_PKL);
	if (hasil.data) {
		grupPklStore.daftar = hasil.data;
	}
	return hasil;
}

export function perbaruiLokasiGrup(id: string, mitraId: string): HasilPerubahanGrup {
	const hasil = domain.perbaruiLokasiGrup(
		grupPklStore.daftar,
		id,
		mitraId,
		OPSI_GRUP_PKL.mitraList
	);
	if (hasil.data) {
		grupPklStore.daftar = hasil.data;
	}
	return hasil;
}

export function perbaruiAnggotaGrup(
	id: string,
	anggotaIds: readonly string[]
): HasilPerubahanGrup {
	const hasil = domain.perbaruiAnggotaGrup(
		grupPklStore.daftar,
		id,
		anggotaIds,
		OPSI_GRUP_PKL.siswaList
	);
	if (hasil.data) {
		grupPklStore.daftar = hasil.data;
	}
	return hasil;
}

export function perbaruiKetuaGrup(id: string, ketuaId: string): HasilPerubahanGrup {
	const hasil = domain.perbaruiKetuaGrup(grupPklStore.daftar, id, ketuaId);
	if (hasil.data) {
		grupPklStore.daftar = hasil.data;
	}
	return hasil;
}
