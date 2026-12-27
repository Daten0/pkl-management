import { PROGRAM_KEAHLIAN, SEMUA_PROGRAM, SEMUA_STATUS } from '../constants.ts';
import type { ProgramKeahlian } from '../constants.ts';
import type {
	BuatGrupPklInput,
	FilterProgram,
	FilterStatus,
	GrupPkl,
	GrupPklFormErrors,
	GrupPklFormResult,
	GrupPklFormValues,
	GrupPklRingkasan,
	HasilPerubahanGrup,
	OpsiGrupPkl,
	OpsiGuruGrup,
	OpsiPencarianGrup,
	OpsiTurunanGrup,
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

export function cariGuruPembimbing(
	grup: Pick<GrupPkl, 'guruPembimbingId'>,
	guruList: readonly OpsiGuruGrup[]
): OpsiGuruGrup | null {
	if (!grup.guruPembimbingId) return null;
	return guruList.find((guru) => guru.id === grup.guruPembimbingId) ?? null;
}

export function validasiGuruPembimbing(
	grup: Pick<GrupPkl, 'programKeahlian' | 'guruPembimbingId'>,
	guruList: readonly OpsiGuruGrup[]
): string | null {
	if (!grup.guruPembimbingId) {
		return 'Guru pembimbing wajib ditetapkan sebelum verifikasi.';
	}

	const guru = guruList.find((item) => item.id === grup.guruPembimbingId);
	if (!guru) {
		return 'Guru pembimbing tidak ditemukan.';
	}

	if (!guru.programKeahlian.includes(grup.programKeahlian)) {
		return 'Guru pembimbing tidak sesuai program keahlian.';
	}

	return null;
}

export function pilihGuruPembimbing(
	grupList: readonly GrupPkl[],
	id: string,
	guruId: string,
	guruList: readonly OpsiGuruGrup[]
): HasilPerubahanGrup {
	const grup = grupList.find((item) => item.id === id);
	if (!grup) {
		return { data: null, error: 'Grup PKL tidak ditemukan.' };
	}

	const idGuru = guruId.trim();
	if (!idGuru) {
		return { data: null, error: 'Guru pembimbing wajib dipilih.' };
	}

	const guru = guruList.find((item) => item.id === idGuru);
	if (!guru) {
		return { data: null, error: 'Guru pembimbing tidak ditemukan.' };
	}

	if (!guru.programKeahlian.includes(grup.programKeahlian)) {
		return { data: null, error: 'Guru pembimbing tidak sesuai program keahlian.' };
	}

	return {
		data: grupList.map((item) =>
			item.id === id ? { ...item, guruPembimbingId: guru.id } : item
		),
		error: null
	};
}

export function verifikasiGrupPkl(
	grupList: readonly GrupPkl[],
	id: string,
	guruList: readonly OpsiGuruGrup[]
): HasilPerubahanGrup {
	const grup = grupList.find((item) => item.id === id);
	if (!grup) {
		return { data: null, error: 'Grup PKL tidak ditemukan.' };
	}

	const errorGuru = validasiGuruPembimbing(grup, guruList);
	if (errorGuru) {
		return { data: null, error: errorGuru };
	}

	return {
		data: ubahStatusGrup(grupList, id, 'Sudah Diverifikasi'),
		error: null
	};
}

export function hapusGrup(grupList: readonly GrupPkl[], id: string): GrupPkl[] {
	return grupList.filter((grup) => grup.id !== id);
}

export function createGrupPklFormValues(): GrupPklFormValues {
	return {
		programKeahlian: '',
		mitraId: '',
		tanggalMasuk: '',
		tanggalSelesai: '',
		anggotaIds: [],
		ketuaId: '',
		guruId: ''
	};
}

export function saringGuruUntukProgram(
	program: ProgramKeahlian,
	guruList: readonly OpsiGuruGrup[]
): OpsiGuruGrup[] {
	return guruList.filter((guru) => guru.programKeahlian.includes(program));
}

export function saringOpsiGrupPerProgram(
	opsi: OpsiGrupPkl,
	program: ProgramKeahlian | ''
): OpsiTurunanGrup {
	if (!program) {
		return { mitraList: [], siswaList: [], guruList: [] };
	}

	return {
		mitraList: opsi.mitraList.filter((mitra) => mitra.programKeahlian === program),
		siswaList: opsi.siswaList.filter((siswa) => siswa.programKeahlian === program),
		guruList: saringGuruUntukProgram(program, opsi.guruList)
	};
}

export function filterOpsiPencarian(
	opsi: readonly OpsiPencarianGrup[],
	query: string
): OpsiPencarianGrup[] {
	const normalizedQuery = query.trim().toLowerCase();

	if (!normalizedQuery) {
		return [...opsi];
	}

	return opsi.filter((item) => item.teksCari.toLowerCase().includes(normalizedQuery));
}

export function tambahAnggotaGrup(
	values: GrupPklFormValues,
	siswaId: string
): GrupPklFormValues {
	const id = siswaId.trim();

	if (!id || values.anggotaIds.includes(id)) {
		return { ...values, anggotaIds: [...values.anggotaIds] };
	}

	return { ...values, anggotaIds: [...values.anggotaIds, id] };
}

export function hapusAnggotaGrup(
	values: GrupPklFormValues,
	siswaId: string
): GrupPklFormValues {
	return {
		...values,
		anggotaIds: values.anggotaIds.filter((id) => id !== siswaId),
		ketuaId: values.ketuaId === siswaId ? '' : values.ketuaId
	};
}

export function parseBuatGrupPklForm(
	values: GrupPklFormValues,
	opsi: OpsiGrupPkl
): GrupPklFormResult {
	const errors: GrupPklFormErrors = {};
	const program = values.programKeahlian;
	const programValid =
		program !== '' && (PROGRAM_KEAHLIAN as readonly string[]).includes(program);
	const mitraId = values.mitraId.trim();
	const tanggalMasuk = values.tanggalMasuk.trim();
	const tanggalSelesai = values.tanggalSelesai.trim();
	const guruId = values.guruId.trim();
	const ketuaId = values.ketuaId.trim();
	const anggotaIds = [
		...new Set(
			values.anggotaIds.map((id) => id.trim()).filter((id) => id.length > 0)
		)
	];

	if (!program) {
		errors.programKeahlian = 'Program keahlian wajib dipilih.';
	} else if (!programValid) {
		errors.programKeahlian = 'Program keahlian tidak valid.';
	}

	if (!mitraId) {
		errors.mitraId = 'Lokasi PKL wajib dipilih.';
	} else {
		const mitra = opsi.mitraList.find((item) => item.id === mitraId);
		if (!mitra) {
			errors.mitraId = 'Lokasi PKL tidak ditemukan.';
		} else if (programValid && mitra.programKeahlian !== program) {
			errors.mitraId = 'Lokasi PKL tidak sesuai program keahlian.';
		}
	}

	if (!tanggalMasuk) {
		errors.tanggalMasuk = 'Tanggal masuk PKL wajib diisi.';
	}

	if (!tanggalSelesai) {
		errors.tanggalSelesai = 'Tanggal selesai PKL wajib diisi.';
	} else if (tanggalMasuk && tanggalSelesai < tanggalMasuk) {
		errors.tanggalSelesai = 'Tanggal selesai PKL tidak boleh lebih awal dari tanggal masuk PKL.';
	}

	const siswaById = new Map(opsi.siswaList.map((siswa) => [siswa.id, siswa]));
	const anggota = anggotaIds.map((id) => siswaById.get(id));
	if (anggotaIds.length === 0) {
		errors.anggotaIds = 'Pilih minimal satu anggota kelompok.';
	} else if (anggota.some((siswa) => siswa === undefined)) {
		errors.anggotaIds = 'Ada anggota kelompok yang tidak ditemukan.';
	} else if (
		programValid &&
		anggota.some((siswa) => siswa?.programKeahlian !== program)
	) {
		errors.anggotaIds = 'Ada anggota kelompok yang tidak sesuai program keahlian.';
	}

	if (anggotaIds.length > 0) {
		if (!ketuaId) {
			errors.ketuaId = 'Pilih ketua kelompok dari anggota terpilih.';
		} else if (!anggotaIds.includes(ketuaId)) {
			errors.ketuaId = 'Ketua kelompok harus berasal dari anggota terpilih.';
		}
	}

	if (!guruId) {
		errors.guruId = 'Guru pembimbing wajib dipilih.';
	} else {
		const guru = opsi.guruList.find((item) => item.id === guruId);
		if (!guru) {
			errors.guruId = 'Guru pembimbing tidak ditemukan.';
		} else if (programValid && !guru.programKeahlian.includes(program)) {
			errors.guruId = 'Guru pembimbing tidak sesuai program keahlian.';
		}
	}

	if (Object.keys(errors).length > 0) {
		return { data: null, errors };
	}

	return {
		data: {
			programKeahlian: program as ProgramKeahlian,
			mitraId,
			tanggalMasuk,
			tanggalSelesai,
			anggotaIds,
			ketuaId,
			guruId
		},
		errors
	};
}

export function buatGrupPkl(input: BuatGrupPklInput, opsi: OpsiGrupPkl): GrupPkl {
	if (!(PROGRAM_KEAHLIAN as readonly string[]).includes(input.programKeahlian)) {
		throw new Error('Program keahlian tidak valid.');
	}

	const mitra = opsi.mitraList.find((item) => item.id === input.mitraId);
	if (!mitra) {
		throw new Error('Lokasi PKL tidak ditemukan.');
	}
	if (mitra.programKeahlian !== input.programKeahlian) {
		throw new Error('Lokasi PKL tidak sesuai program keahlian.');
	}

	const guru = opsi.guruList.find((item) => item.id === input.guruId);
	if (!guru) {
		throw new Error('Guru pembimbing tidak ditemukan.');
	}
	if (!guru.programKeahlian.includes(input.programKeahlian)) {
		throw new Error('Guru pembimbing tidak sesuai program keahlian.');
	}

	const siswaById = new Map(opsi.siswaList.map((siswa) => [siswa.id, siswa]));
	const namaAnggota: string[] = [];

	for (const id of input.anggotaIds) {
		const siswa = siswaById.get(id);
		if (!siswa) {
			throw new Error('Anggota kelompok tidak ditemukan.');
		}
		if (siswa.programKeahlian !== input.programKeahlian) {
			throw new Error('Anggota kelompok tidak sesuai program keahlian.');
		}
		namaAnggota.push(siswa.nama);
	}

	const ketua = siswaById.get(input.ketuaId);
	if (!ketua || !input.anggotaIds.includes(input.ketuaId)) {
		throw new Error('Ketua kelompok harus berasal dari anggota terpilih.');
	}

	return {
		id: generateGrupPklId(),
		namaLokasiPkl: mitra.nama,
		programKeahlian: input.programKeahlian,
		status: 'Belum Diverifikasi',
		anggota: namaAnggota,
		mitraId: mitra.id,
		tanggalMasuk: input.tanggalMasuk,
		tanggalSelesai: input.tanggalSelesai,
		ketua: ketua.nama,
		guruPembimbingId: guru.id
	};
}

export function generateGrupPklId(): string {
	if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
		return crypto.randomUUID();
	}

	return `grup-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}
