import { describe, expect, test } from 'bun:test';
import { INITIAL_GURU } from '../src/lib/features/admin/akun-guru/constants.ts';
import { INITIAL_SISWA } from '../src/lib/features/admin/akun-siswa/constants.ts';
import {
	INITIAL_GRUP_PKL,
	PROGRAM_KEAHLIAN,
	SEMUA_PROGRAM,
	SEMUA_STATUS
} from '../src/lib/features/admin/grup-pkl/constants.ts';
import type {
	GrupPkl,
	GrupPklFormValues,
	OpsiGrupPkl,
	OpsiPencarianGrup
} from '../src/lib/features/admin/grup-pkl/types.ts';
import {
	bisaMengubahGrup,
	buatGrupPkl,
	cariAnggotaGrup,
	cariGuruPembimbing,
	cariKetuaGrup,
	cariMitraGrup,
	createGrupPklFormValues,
	filterGrupPkl,
	filterOpsiPencarian,
	formatPeriodeGrup,
	hapusAnggotaGrup,
	hapusGrup,
	hitungRingkasanGrupPkl,
	parseBuatGrupPklForm,
	perbaruiAnggotaGrup,
	perbaruiKetuaGrup,
	perbaruiLokasiGrup,
	pilihGuruPembimbing,
	saringGuruUntukProgram,
	saringOpsiGrupPerProgram,
	tambahAnggotaGrup,
	validasiGuruPembimbing,
	verifikasiGrupPkl
} from '../src/lib/features/admin/grup-pkl/utils/grup_pkl.ts';
import { INITIAL_MITRA } from '../src/lib/features/admin/mitra-lokasi/constants.ts';
import { formatKelas } from '../src/lib/utils/kelas.ts';

const ID_TELEKOM = 'c32d3091-26f9-492c-b700-aeea250b1a11';
const ID_SOLUSI = '5c7729e2-17f1-4ea4-818d-3c543d425ca6';
const ID_DIGITAL = '25e5ac4a-a5b3-4e15-8eb8-f0718717821a';
const ID_STUDIO = '3fd0f7f1-898e-4751-a616-ee184592ff96';
const ID_KAP = '68630e25-1abc-47c5-9dd2-be9c6facb84a';
const ID_DISKOMINFO = '2f2133d5-7cce-4c00-a96a-aa65067558fc';
const ID_PELINDO = '2732c8f3-710d-45e7-9db7-81596ab5171d';
const ID_RUMAH = 'e451f710-55d0-482d-9259-d2ddb3baab88';

const ID_MITRA_TELEKOM = 'mitra-001';
const ID_MITRA_TKJ_LAIN = 'mitra-007';
const ID_MITRA_RPL = 'mitra-003';
const ID_SISWA_ANDI = '3f6c1a2b-7d4e-4c8f-9a1b-2d3e4f5a6b7c';
const ID_SISWA_PUTRI = '9d1f3b5c-7a9e-4c1d-8f2b-4e6a8c0d2f5b';
const ID_SISWA_FAJAR = '5e7a9c1d-3f5b-4c7e-9a1c-3e5b7d9f0a2c';
const ID_SISWA_AYU = '0f2d4b6a-8c0e-4d2f-b6a8-4c6e0f2d4b7a';
const ID_GURU_BAMBANG = '6b1e4f2a-8c3d-4a7b-9e5f-1d2c3b4a5e6f';
const ID_GURU_DEWI = 'a7c2e9d4-3f1b-4b6c-8d2e-5f7a9c1b3d4e';
const ID_GURU_RINA = 'e4b8a1c6-7d3f-4d9e-b2c4-6a8e0f2d4b6c';
const ID_GURU_LESTARI = '9c3e7a1f-2b4d-4f5a-8e6c-0a2c4e6b8d1f';
const ID_GURU_YUSUF = '3a7c1e5f-8b2d-4a3c-9f4e-6d8b0c2a4e6f';

const ERROR_TERKUNCI = 'Grup PKL yang sudah diverifikasi tidak dapat diubah.';

const OPSI_GRUP: OpsiGrupPkl = {
	mitraList: INITIAL_MITRA,
	siswaList: INITIAL_SISWA,
	guruList: INITIAL_GURU
};

function idSaja(grupList: readonly GrupPkl[]): string[] {
	return grupList.map((grup) => grup.id);
}

function salinData(): GrupPkl[] {
	return INITIAL_GRUP_PKL.map((grup) => ({
		...grup,
		anggotaIds: [...grup.anggotaIds],
		mentor: { ...grup.mentor }
	}));
}

function formValid(): GrupPklFormValues {
	return {
		programKeahlian: 'Teknik Komputer dan Jaringan',
		mitraId: ID_MITRA_TELEKOM,
		tanggalMasuk: '2026-07-01',
		tanggalSelesai: '2026-12-31',
		anggotaIds: [ID_SISWA_ANDI, ID_SISWA_PUTRI],
		ketuaId: ID_SISWA_ANDI,
		guruId: ID_GURU_BAMBANG
	};
}

describe('filter grup PKL', () => {
	test('mencocokkan UUID parsial maupun penuh tanpa peka huruf dan spasi tepi', () => {
		expect(
			idSaja(filterGrupPkl(INITIAL_GRUP_PKL, 'c32d3091', SEMUA_PROGRAM, SEMUA_STATUS, INITIAL_SISWA))
		).toEqual([ID_TELEKOM]);
		expect(
			idSaja(
				filterGrupPkl(
					INITIAL_GRUP_PKL,
					'  C32D3091-26F9-492C  ',
					SEMUA_PROGRAM,
					SEMUA_STATUS,
					INITIAL_SISWA
				)
			)
		).toEqual([ID_TELEKOM]);
		expect(
			idSaja(
				filterGrupPkl(
					INITIAL_GRUP_PKL,
					'5C7729E2-17F1-4EA4-818D-3C543D425CA6',
					SEMUA_PROGRAM,
					SEMUA_STATUS,
					INITIAL_SISWA
				)
			)
		).toEqual([ID_SOLUSI]);
	});

	test('mencocokkan nama anggota sebagian, case-insensitive, dan mengabaikan spasi tepi', () => {
		expect(
			idSaja(filterGrupPkl(INITIAL_GRUP_PKL, '  AYU  ', SEMUA_PROGRAM, SEMUA_STATUS, INITIAL_SISWA))
		).toEqual([ID_DIGITAL, ID_RUMAH]);

		expect(
			idSaja(
				filterGrupPkl(
					INITIAL_GRUP_PKL,
					'  rizky ramadhan  ',
					SEMUA_PROGRAM,
					SEMUA_STATUS,
					INITIAL_SISWA
				)
			)
		).toEqual([ID_STUDIO]);

		expect(
			idSaja(
				filterGrupPkl(INITIAL_GRUP_PKL, 'Muhammad Rizky', SEMUA_PROGRAM, SEMUA_STATUS, INITIAL_SISWA)
			)
		).toEqual([ID_DISKOMINFO]);
	});

	test('menggabungkan pencarian, program keahlian, dan status dengan AND', () => {
		expect(
			idSaja(
				filterGrupPkl(
					INITIAL_GRUP_PKL,
					'Ayu',
					'Rekayasa Perangkat Lunak',
					'Belum Diverifikasi',
					INITIAL_SISWA
				)
			)
		).toEqual([ID_RUMAH]);

		expect(
			idSaja(
				filterGrupPkl(
					INITIAL_GRUP_PKL,
					'bagus',
					'Rekayasa Perangkat Lunak',
					'Sudah Diverifikasi',
					INITIAL_SISWA
				)
			)
		).toEqual([ID_DIGITAL]);

		expect(
			idSaja(
				filterGrupPkl(
					INITIAL_GRUP_PKL,
					'fajar',
					'Teknik Komputer dan Jaringan',
					SEMUA_STATUS,
					INITIAL_SISWA
				)
			)
		).toEqual([ID_TELEKOM, ID_SOLUSI, ID_PELINDO]);

		expect(
			idSaja(
				filterGrupPkl(
					INITIAL_GRUP_PKL,
					'',
					'Teknik Komputer dan Jaringan',
					'Sudah Diverifikasi',
					INITIAL_SISWA
				)
			)
		).toEqual([ID_TELEKOM, ID_PELINDO]);

		expect(
			idSaja(filterGrupPkl(INITIAL_GRUP_PKL, '', SEMUA_PROGRAM, 'Belum Diverifikasi', INITIAL_SISWA))
		).toEqual([ID_SOLUSI, ID_STUDIO, ID_DISKOMINFO, ID_RUMAH]);
	});

	test('pencarian tanpa hasil menghasilkan daftar kosong dan reset mengembalikan semua data', () => {
		const kosong = filterGrupPkl(
			INITIAL_GRUP_PKL,
			'tidak-ada-yang-cocok',
			SEMUA_PROGRAM,
			SEMUA_STATUS,
			INITIAL_SISWA
		);
		expect(kosong).toEqual([]);

		expect(
			filterGrupPkl(INITIAL_GRUP_PKL, 'Ayu', 'Multimedia', SEMUA_STATUS, INITIAL_SISWA)
		).toEqual([]);

		const setelahReset = filterGrupPkl(
			INITIAL_GRUP_PKL,
			'',
			SEMUA_PROGRAM,
			SEMUA_STATUS,
			INITIAL_SISWA
		);
		expect(setelahReset).toHaveLength(INITIAL_GRUP_PKL.length);
	});

	test('tidak mengubah daftar sumber', () => {
		const sumber = salinData();
		const hasil = filterGrupPkl(sumber, 'Ayu', SEMUA_PROGRAM, SEMUA_STATUS, INITIAL_SISWA);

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

describe('kunci verifikasi final grup PKL', () => {
	test('verifikasi mengubah grup belum diverifikasi menjadi sudah diverifikasi tanpa mengubah sumber', () => {
		const sumber = salinData();
		const hasil = verifikasiGrupPkl(sumber, ID_STUDIO, OPSI_GRUP);

		expect(hasil.error).toBeNull();
		expect(hasil.data).not.toBe(sumber);
		expect(hasil.data).toHaveLength(sumber.length);
		expect(hasil.data?.find((grup) => grup.id === ID_STUDIO)?.status).toBe('Sudah Diverifikasi');
		for (const grup of hasil.data ?? []) {
			if (grup.id === ID_STUDIO) continue;
			expect(grup.status).toBe(sumber.find((asal) => asal.id === grup.id)?.status);
		}
		expect(sumber.find((grup) => grup.id === ID_STUDIO)?.status).toBe('Belum Diverifikasi');
	});

	test('grup yang sudah diverifikasi tidak dapat diverifikasi ulang', () => {
		const sumber = salinData();
		const hasil = verifikasiGrupPkl(sumber, ID_TELEKOM, OPSI_GRUP);

		expect(hasil.data).toBeNull();
		expect(hasil.error).toBe(ERROR_TERKUNCI);
		expect(sumber.find((grup) => grup.id === ID_TELEKOM)?.status).toBe('Sudah Diverifikasi');
	});

	test('bisaMengubahGrup hanya benar untuk grup belum diverifikasi', () => {
		expect(bisaMengubahGrup({ status: 'Belum Diverifikasi' })).toBe(true);
		expect(bisaMengubahGrup({ status: 'Sudah Diverifikasi' })).toBe(false);
	});

	test('seluruh mutasi menolak grup yang sudah diverifikasi tanpa mengubah sumber', () => {
		const sumber = salinData();

		const guru = pilihGuruPembimbing(sumber, ID_TELEKOM, ID_GURU_DEWI, INITIAL_GURU);
		expect(guru.data).toBeNull();
		expect(guru.error).toBe(ERROR_TERKUNCI);

		const lokasi = perbaruiLokasiGrup(sumber, ID_TELEKOM, ID_MITRA_TKJ_LAIN, INITIAL_MITRA);
		expect(lokasi.data).toBeNull();
		expect(lokasi.error).toBe(ERROR_TERKUNCI);

		const anggota = perbaruiAnggotaGrup(sumber, ID_TELEKOM, [ID_SISWA_PUTRI], INITIAL_SISWA);
		expect(anggota.data).toBeNull();
		expect(anggota.error).toBe(ERROR_TERKUNCI);

		const ketua = perbaruiKetuaGrup(sumber, ID_TELEKOM, ID_SISWA_PUTRI);
		expect(ketua.data).toBeNull();
		expect(ketua.error).toBe(ERROR_TERKUNCI);

		expect(sumber.find((grup) => grup.id === ID_TELEKOM)).toEqual(
			INITIAL_GRUP_PKL.find((grup) => grup.id === ID_TELEKOM)
		);
	});

	test('mutasi menolak id grup yang tidak dikenal', () => {
		const sumber = salinData();

		expect(pilihGuruPembimbing(sumber, 'grup-tidak-ada', ID_GURU_BAMBANG, INITIAL_GURU)).toMatchObject(
			{ data: null, error: 'Grup PKL tidak ditemukan.' }
		);
		expect(
			perbaruiLokasiGrup(sumber, 'grup-tidak-ada', ID_MITRA_TELEKOM, INITIAL_MITRA)
		).toMatchObject({ data: null, error: 'Grup PKL tidak ditemukan.' });
		expect(
			perbaruiAnggotaGrup(sumber, 'grup-tidak-ada', [ID_SISWA_ANDI], INITIAL_SISWA)
		).toMatchObject({ data: null, error: 'Grup PKL tidak ditemukan.' });
		expect(perbaruiKetuaGrup(sumber, 'grup-tidak-ada', ID_SISWA_ANDI)).toMatchObject({
			data: null,
			error: 'Grup PKL tidak ditemukan.'
		});
		expect(verifikasiGrupPkl(sumber, 'grup-tidak-ada', OPSI_GRUP)).toMatchObject({
			data: null,
			error: 'Grup PKL tidak ditemukan.'
		});
	});
});

describe('guru pembimbing grup PKL', () => {
	test('mencari guru berdasarkan id dan mengembalikan null bila kosong atau tidak dikenal', () => {
		expect(cariGuruPembimbing({ guruPembimbingId: null }, INITIAL_GURU)).toBeNull();
		expect(cariGuruPembimbing({ guruPembimbingId: 'guru-tidak-ada' }, INITIAL_GURU)).toBeNull();
		expect(cariGuruPembimbing({ guruPembimbingId: ID_GURU_BAMBANG }, INITIAL_GURU)?.nama).toBe(
			'Bambang Sutrisno'
		);
	});

	test('menyaring guru sesuai program keahlian', () => {
		expect(
			saringGuruUntukProgram('Teknik Komputer dan Jaringan', INITIAL_GURU).map((guru) => guru.nama)
		).toEqual(['Bambang Sutrisno', 'Dewi Kartika Sari', 'Yusuf Maulana', 'Rudi Hartono']);
		expect(saringGuruUntukProgram('Multimedia', INITIAL_GURU).map((guru) => guru.nama)).toEqual([
			'Hendra Wijaya',
			'Rina Marlina',
			'Yusuf Maulana',
			'Nurul Hidayah'
		]);
	});

	test('menetapkan guru sesuai program pada grup tanpa guru tanpa mengubah status', () => {
		const sumber = salinData();
		const hasil = pilihGuruPembimbing(sumber, ID_SOLUSI, ID_GURU_BAMBANG, INITIAL_GURU);

		expect(hasil.error).toBeNull();
		expect(hasil.data).not.toBeNull();
		expect(hasil.data).not.toBe(sumber);
		expect(hasil.data?.find((grup) => grup.id === ID_SOLUSI)).toMatchObject({
			guruPembimbingId: ID_GURU_BAMBANG,
			status: 'Belum Diverifikasi'
		});
		expect(sumber.find((grup) => grup.id === ID_SOLUSI)?.guruPembimbingId).toBeNull();
	});

	test('guru yang sama boleh ditetapkan pada lebih dari satu grup belum diverifikasi', () => {
		const sumber = salinData();
		const pertama = pilihGuruPembimbing(sumber, ID_SOLUSI, ID_GURU_YUSUF, INITIAL_GURU);
		expect(pertama.error).toBeNull();

		const kedua = pilihGuruPembimbing(pertama.data ?? [], ID_RUMAH, ID_GURU_YUSUF, INITIAL_GURU);
		expect(kedua.error).toBeNull();
		expect(kedua.data?.find((grup) => grup.id === ID_SOLUSI)?.guruPembimbingId).toBe(
			ID_GURU_YUSUF
		);
		expect(kedua.data?.find((grup) => grup.id === ID_RUMAH)?.guruPembimbingId).toBe(
			ID_GURU_YUSUF
		);
	});

	test('menolak guru kosong, tidak ditemukan, atau tidak sesuai program tanpa mengubah data', () => {
		const sumber = salinData();

		const kosong = pilihGuruPembimbing(sumber, ID_SOLUSI, '   ', INITIAL_GURU);
		expect(kosong.data).toBeNull();
		expect(kosong.error).toBe('Guru pembimbing wajib dipilih.');

		const tidakAda = pilihGuruPembimbing(sumber, ID_SOLUSI, 'guru-tidak-ada', INITIAL_GURU);
		expect(tidakAda.data).toBeNull();
		expect(tidakAda.error).toBe('Guru pembimbing tidak ditemukan.');

		const salahProgram = pilihGuruPembimbing(sumber, ID_SOLUSI, ID_GURU_LESTARI, INITIAL_GURU);
		expect(salahProgram.data).toBeNull();
		expect(salahProgram.error).toBe('Guru pembimbing tidak sesuai program keahlian.');
		expect(sumber.find((grup) => grup.id === ID_SOLUSI)?.guruPembimbingId).toBeNull();
	});

	test('validasi guru pembimbing membedakan guru kosong, hilang, dan salah program', () => {
		expect(
			validasiGuruPembimbing(
				{ programKeahlian: 'Teknik Komputer dan Jaringan', guruPembimbingId: null },
				INITIAL_GURU
			)
		).toBe('Guru pembimbing wajib ditetapkan sebelum verifikasi.');
		expect(
			validasiGuruPembimbing(
				{ programKeahlian: 'Teknik Komputer dan Jaringan', guruPembimbingId: 'guru-tidak-ada' },
				INITIAL_GURU
			)
		).toBe('Guru pembimbing tidak ditemukan.');
		expect(
			validasiGuruPembimbing(
				{ programKeahlian: 'Teknik Komputer dan Jaringan', guruPembimbingId: ID_GURU_LESTARI },
				INITIAL_GURU
			)
		).toBe('Guru pembimbing tidak sesuai program keahlian.');
		expect(
			validasiGuruPembimbing(
				{ programKeahlian: 'Teknik Komputer dan Jaringan', guruPembimbingId: ID_GURU_BAMBANG },
				INITIAL_GURU
			)
		).toBeNull();
	});
});

describe('verifikasi grup PKL', () => {
	test('menolak verifikasi grup yang belum memiliki guru pembimbing', () => {
		const sumber = salinData();
		const hasil = verifikasiGrupPkl(sumber, ID_SOLUSI, OPSI_GRUP);

		expect(hasil.data).toBeNull();
		expect(hasil.error).toBe('Guru pembimbing wajib ditetapkan sebelum verifikasi.');
		expect(sumber.find((grup) => grup.id === ID_SOLUSI)?.status).toBe('Belum Diverifikasi');
	});

	test('menolak verifikasi bila guru tidak sesuai program keahlian', () => {
		const sumber = salinData().map((grup) =>
			grup.id === ID_SOLUSI ? { ...grup, guruPembimbingId: ID_GURU_LESTARI } : grup
		);
		const hasil = verifikasiGrupPkl(sumber, ID_SOLUSI, OPSI_GRUP);

		expect(hasil.data).toBeNull();
		expect(hasil.error).toBe('Guru pembimbing tidak sesuai program keahlian.');
	});

	test('menolak verifikasi bila anggota kosong', () => {
		const sumber = salinData().map((grup) =>
			grup.id === ID_SOLUSI
				? { ...grup, guruPembimbingId: ID_GURU_BAMBANG, anggotaIds: [], ketuaId: '' }
				: grup
		);
		const hasil = verifikasiGrupPkl(sumber, ID_SOLUSI, OPSI_GRUP);

		expect(hasil.data).toBeNull();
		expect(hasil.error).toBe('Pilih minimal satu anggota kelompok.');
	});

	test('menolak verifikasi bila ketua belum dipilih', () => {
		const sumber = salinData().map((grup) =>
			grup.id === ID_SOLUSI ? { ...grup, guruPembimbingId: ID_GURU_BAMBANG, ketuaId: '' } : grup
		);
		const hasil = verifikasiGrupPkl(sumber, ID_SOLUSI, OPSI_GRUP);

		expect(hasil.data).toBeNull();
		expect(hasil.error).toBe('Pilih ketua kelompok dari anggota terpilih.');
	});

	test('menolak verifikasi bila lokasi tidak sesuai program keahlian', () => {
		const sumber = salinData().map((grup) =>
			grup.id === ID_SOLUSI
				? { ...grup, guruPembimbingId: ID_GURU_BAMBANG, mitraId: ID_MITRA_RPL }
				: grup
		);
		const hasil = verifikasiGrupPkl(sumber, ID_SOLUSI, OPSI_GRUP);

		expect(hasil.data).toBeNull();
		expect(hasil.error).toBe('Lokasi PKL tidak sesuai program keahlian.');
	});

	test('memverifikasi grup yang sudah memiliki guru valid tanpa mengubah guru', () => {
		const sumber = salinData();
		const hasil = verifikasiGrupPkl(sumber, ID_STUDIO, OPSI_GRUP);

		expect(hasil.error).toBeNull();
		expect(hasil.data?.find((grup) => grup.id === ID_STUDIO)).toMatchObject({
			status: 'Sudah Diverifikasi',
			guruPembimbingId: ID_GURU_RINA
		});
		expect(sumber.find((grup) => grup.id === ID_STUDIO)?.status).toBe('Belum Diverifikasi');
	});

	test('berhasil memverifikasi setelah guru ditetapkan terlebih dahulu', () => {
		const sumber = salinData();
		const setelahPilih = pilihGuruPembimbing(sumber, ID_SOLUSI, ID_GURU_BAMBANG, INITIAL_GURU);
		expect(setelahPilih.error).toBeNull();

		const hasil = verifikasiGrupPkl(setelahPilih.data ?? [], ID_SOLUSI, OPSI_GRUP);
		expect(hasil.error).toBeNull();
		expect(hasil.data?.find((grup) => grup.id === ID_SOLUSI)).toMatchObject({
			status: 'Sudah Diverifikasi',
			guruPembimbingId: ID_GURU_BAMBANG
		});
	});

	test('setelah diverifikasi, mutasi lanjutan pada grup tersebut ditolak', () => {
		const sumber = salinData();
		const terverifikasi = verifikasiGrupPkl(sumber, ID_STUDIO, OPSI_GRUP);
		expect(terverifikasi.error).toBeNull();

		const setelahnya = pilihGuruPembimbing(
			terverifikasi.data ?? [],
			ID_STUDIO,
			ID_GURU_DEWI,
			INITIAL_GURU
		);
		expect(setelahnya.data).toBeNull();
		expect(setelahnya.error).toBe(ERROR_TERKUNCI);
	});
});

describe('ubah lokasi grup PKL', () => {
	test('mengganti lokasi sesuai program tanpa mengubah status maupun sumber', () => {
		const sumber = salinData();
		const hasil = perbaruiLokasiGrup(sumber, ID_SOLUSI, ID_MITRA_TKJ_LAIN, INITIAL_MITRA);

		expect(hasil.error).toBeNull();
		expect(hasil.data?.find((grup) => grup.id === ID_SOLUSI)).toMatchObject({
			mitraId: ID_MITRA_TKJ_LAIN,
			status: 'Belum Diverifikasi'
		});
		expect(sumber.find((grup) => grup.id === ID_SOLUSI)?.mitraId).toBe('mitra-002');
	});

	test('menolak lokasi kosong, tidak ditemukan, atau tidak sesuai program', () => {
		const sumber = salinData();

		const kosong = perbaruiLokasiGrup(sumber, ID_SOLUSI, '   ', INITIAL_MITRA);
		expect(kosong.data).toBeNull();
		expect(kosong.error).toBe('Lokasi PKL wajib dipilih.');

		const tidakAda = perbaruiLokasiGrup(sumber, ID_SOLUSI, 'mitra-tidak-ada', INITIAL_MITRA);
		expect(tidakAda.data).toBeNull();
		expect(tidakAda.error).toBe('Lokasi PKL tidak ditemukan.');

		const salahProgram = perbaruiLokasiGrup(sumber, ID_SOLUSI, ID_MITRA_RPL, INITIAL_MITRA);
		expect(salahProgram.data).toBeNull();
		expect(salahProgram.error).toBe('Lokasi PKL tidak sesuai program keahlian.');
	});
});

describe('ubah anggota grup PKL', () => {
	test('menyimpan anggota unik sesuai urutan dan mempertahankan ketua yang masih menjadi anggota', () => {
		const sumber = salinData();
		const hasil = perbaruiAnggotaGrup(
			sumber,
			ID_SOLUSI,
			[ID_SISWA_PUTRI, ID_SISWA_FAJAR, ID_SISWA_FAJAR, '   '],
			INITIAL_SISWA
		);

		expect(hasil.error).toBeNull();
		expect(hasil.data?.find((grup) => grup.id === ID_SOLUSI)).toMatchObject({
			anggotaIds: [ID_SISWA_PUTRI, ID_SISWA_FAJAR],
			ketuaId: ID_SISWA_FAJAR,
			status: 'Belum Diverifikasi'
		});
		expect(sumber.find((grup) => grup.id === ID_SOLUSI)?.anggotaIds).toEqual([
			ID_SISWA_FAJAR,
			ID_SISWA_PUTRI
		]);
	});

	test('mengosongkan ketua bila ketua dihapus dari anggota', () => {
		const sumber = salinData();
		const hasil = perbaruiAnggotaGrup(sumber, ID_SOLUSI, [ID_SISWA_PUTRI], INITIAL_SISWA);

		expect(hasil.error).toBeNull();
		expect(hasil.data?.find((grup) => grup.id === ID_SOLUSI)).toMatchObject({
			anggotaIds: [ID_SISWA_PUTRI],
			ketuaId: ''
		});
	});

	test('menolak anggota kosong, tidak ditemukan, atau tidak sesuai program', () => {
		const sumber = salinData();

		const kosong = perbaruiAnggotaGrup(sumber, ID_SOLUSI, [], INITIAL_SISWA);
		expect(kosong.data).toBeNull();
		expect(kosong.error).toBe('Pilih minimal satu anggota kelompok.');

		const tidakAda = perbaruiAnggotaGrup(sumber, ID_SOLUSI, ['siswa-tidak-ada'], INITIAL_SISWA);
		expect(tidakAda.data).toBeNull();
		expect(tidakAda.error).toBe('Ada anggota kelompok yang tidak ditemukan.');

		const salahProgram = perbaruiAnggotaGrup(
			sumber,
			ID_SOLUSI,
			[ID_SISWA_FAJAR, ID_SISWA_AYU],
			INITIAL_SISWA
		);
		expect(salahProgram.data).toBeNull();
		expect(salahProgram.error).toBe('Ada anggota kelompok yang tidak sesuai program keahlian.');
		expect(sumber.find((grup) => grup.id === ID_SOLUSI)?.anggotaIds).toEqual([
			ID_SISWA_FAJAR,
			ID_SISWA_PUTRI
		]);
	});
});

describe('ubah ketua grup PKL', () => {
	test('mengganti ketua dari anggota terpilih tanpa mengubah anggota maupun status', () => {
		const sumber = salinData();
		const hasil = perbaruiKetuaGrup(sumber, ID_SOLUSI, ID_SISWA_PUTRI);

		expect(hasil.error).toBeNull();
		expect(hasil.data?.find((grup) => grup.id === ID_SOLUSI)).toMatchObject({
			ketuaId: ID_SISWA_PUTRI,
			anggotaIds: [ID_SISWA_FAJAR, ID_SISWA_PUTRI],
			status: 'Belum Diverifikasi'
		});
		expect(sumber.find((grup) => grup.id === ID_SOLUSI)?.ketuaId).toBe(ID_SISWA_FAJAR);
	});

	test('menolak ketua kosong atau bukan anggota terpilih', () => {
		const sumber = salinData();

		const kosong = perbaruiKetuaGrup(sumber, ID_SOLUSI, '   ');
		expect(kosong.data).toBeNull();
		expect(kosong.error).toBe('Pilih ketua kelompok dari anggota terpilih.');

		const bukanAnggota = perbaruiKetuaGrup(sumber, ID_SOLUSI, 'id-siswa-lain');
		expect(bukanAnggota.data).toBeNull();
		expect(bukanAnggota.error).toBe('Ketua kelompok harus berasal dari anggota terpilih.');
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
	test('berisi 8 grup dengan UUID v4 unik, relasi valid, dan satu grup tanpa guru', () => {
		const polaUuidV4 = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
		const idUnik = new Set(INITIAL_GRUP_PKL.map((grup) => grup.id));
		const statusUnik = new Set(INITIAL_GRUP_PKL.map((grup) => grup.status));
		const grupTanpaGuru = INITIAL_GRUP_PKL.filter((grup) => grup.guruPembimbingId === null);

		expect(INITIAL_GRUP_PKL).toHaveLength(8);
		expect(idUnik.size).toBe(8);
		expect(grupTanpaGuru.map((grup) => grup.id)).toEqual([ID_SOLUSI]);
		for (const grup of INITIAL_GRUP_PKL) {
			expect(polaUuidV4.test(grup.id)).toBe(true);
			expect((PROGRAM_KEAHLIAN as readonly string[]).includes(grup.programKeahlian)).toBe(true);
			expect(grup.anggotaIds.length).toBeGreaterThan(1);
			expect(grup.ketuaId).not.toBe('');
			expect(grup.anggotaIds).toContain(grup.ketuaId);

			const mitra = INITIAL_MITRA.find((item) => item.id === grup.mitraId);
			expect(mitra?.programKeahlian).toBe(grup.programKeahlian);

			for (const anggotaId of grup.anggotaIds) {
				const siswa = INITIAL_SISWA.find((item) => item.id === anggotaId);
				expect(siswa?.programKeahlian).toBe(grup.programKeahlian);
			}

			if (grup.guruPembimbingId !== null) {
				const guru = INITIAL_GURU.find((item) => item.id === grup.guruPembimbingId);
				expect(guru?.programKeahlian.includes(grup.programKeahlian)).toBe(true);
			}

			expect(typeof grup.mentor.nama).toBe('string');
			expect(typeof grup.mentor.phone).toBe('string');
			expect(grup.tanggalMasuk <= grup.tanggalSelesai).toBe(true);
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

	test('verifikasi yang berhasil memindahkan hitungan tanpa mengubah total', () => {
		const setelahVerifikasi = verifikasiGrupPkl(salinData(), ID_DISKOMINFO, OPSI_GRUP);
		expect(setelahVerifikasi.error).toBeNull();
		expect(hitungRingkasanGrupPkl(setelahVerifikasi.data ?? [])).toEqual({
			totalGrup: 8,
			sudahDiverifikasi: 5,
			belumDiverifikasi: 3
		});
	});

	test('verifikasi yang gagal mempertahankan hitungan', () => {
		const gagal = verifikasiGrupPkl(salinData(), ID_SOLUSI, OPSI_GRUP);
		expect(gagal.data).toBeNull();
		expect(hitungRingkasanGrupPkl(INITIAL_GRUP_PKL)).toEqual({
			totalGrup: 8,
			sudahDiverifikasi: 4,
			belumDiverifikasi: 4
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

describe('opsi turunan dan pencarian grup PKL', () => {
	test('program keahlian menyaring lokasi, anggota, dan guru yang sesuai', () => {
		const tkj = saringOpsiGrupPerProgram(OPSI_GRUP, 'Teknik Komputer dan Jaringan');
		expect(tkj.mitraList.map((mitra) => mitra.id)).toEqual([
			'mitra-001',
			'mitra-002',
			'mitra-007'
		]);
		expect(tkj.siswaList.map((siswa) => siswa.nama)).toEqual([
			'Andi Muhammad Fadli',
			'Putri Amelia Sari',
			'Fajar Nugroho'
		]);
		expect(tkj.guruList.map((guru) => guru.nama)).toEqual([
			'Bambang Sutrisno',
			'Dewi Kartika Sari',
			'Yusuf Maulana',
			'Rudi Hartono'
		]);

		const rpl = saringOpsiGrupPerProgram(OPSI_GRUP, 'Rekayasa Perangkat Lunak');
		expect(rpl.mitraList.map((mitra) => mitra.id)).toEqual(['mitra-003', 'mitra-008']);
		expect(rpl.siswaList.map((siswa) => siswa.nama)).toEqual([
			'Siti Nurhaliza Putri',
			'Bagus Setiawan',
			'Ayu Wulandari'
		]);
		expect(rpl.guruList.map((guru) => guru.nama)).toEqual([
			'Dewi Kartika Sari',
			'Lestari Handayani',
			'Yusuf Maulana',
			'Taufik Hidayat'
		]);
	});

	test('program kosong mengosongkan semua opsi turunan', () => {
		expect(saringOpsiGrupPerProgram(OPSI_GRUP, '')).toEqual({
			mitraList: [],
			siswaList: [],
			guruList: []
		});
	});

	test('pencarian opsi mencocokkan nama, NIS, dan kelas tanpa peka huruf', () => {
		const tkj = saringOpsiGrupPerProgram(OPSI_GRUP, 'Teknik Komputer dan Jaringan');
		const opsiMitra: OpsiPencarianGrup[] = OPSI_GRUP.mitraList.map((mitra) => ({
			id: mitra.id,
			label: mitra.nama,
			teksCari: mitra.nama
		}));
		const opsiSiswa: OpsiPencarianGrup[] = tkj.siswaList.map((siswa) => {
			const kelas = formatKelas(siswa.kelas);
			return {
				id: siswa.id,
				label: `${siswa.nis} — ${siswa.nama} (${kelas})`,
				teksCari: `${siswa.nama} ${siswa.nis} ${kelas}`
			};
		});
		const opsiSemuaSiswa: OpsiPencarianGrup[] = OPSI_GRUP.siswaList.map((siswa) => {
			const kelas = formatKelas(siswa.kelas);
			return {
				id: siswa.id,
				label: `${siswa.nis} — ${siswa.nama} (${kelas})`,
				teksCari: `${siswa.nama} ${siswa.nis} ${kelas}`
			};
		});

		expect(filterOpsiPencarian(opsiMitra, '  digital ').map((item) => item.id)).toEqual([
			'mitra-003'
		]);
		expect(filterOpsiPencarian(opsiMitra, 'tidak-ada')).toEqual([]);

		expect(opsiSiswa[0].label).toBe('0051234501 — Andi Muhammad Fadli (XII TKJ)');
		expect(filterOpsiPencarian(opsiSiswa, '0051234506').map((item) => item.id)).toEqual([
			ID_SISWA_PUTRI
		]);
		expect(filterOpsiPencarian(opsiSiswa, 'andi').map((item) => item.id)).toEqual([
			ID_SISWA_ANDI
		]);
		expect(filterOpsiPencarian(opsiSiswa, 'xii tkj').map((item) => item.id)).toEqual([
			ID_SISWA_ANDI,
			ID_SISWA_PUTRI,
			ID_SISWA_FAJAR
		]);
		expect(filterOpsiPencarian(opsiSemuaSiswa, 'dkv')).toHaveLength(2);
		expect(filterOpsiPencarian(opsiSemuaSiswa, 'xii dkv')).toHaveLength(2);

		const semua = filterOpsiPencarian(opsiSiswa, '   ');
		expect(semua).not.toBe(opsiSiswa);
		expect(semua.map((item) => item.id)).toEqual([
			ID_SISWA_ANDI,
			ID_SISWA_PUTRI,
			ID_SISWA_FAJAR
		]);
	});
});

describe('form buat grup PKL', () => {
	test('nilai awal form kosong dan tidak memiliki anggota maupun ketua', () => {
		expect(createGrupPklFormValues()).toEqual({
			programKeahlian: '',
			mitraId: '',
			tanggalMasuk: '',
			tanggalSelesai: '',
			anggotaIds: [],
			ketuaId: '',
			guruId: ''
		});
	});

	test('menambah anggota sesuai urutan tanpa duplikasi dan tanpa memilih ketua otomatis', () => {
		const awal = createGrupPklFormValues();
		const setelahAndi = tambahAnggotaGrup(awal, ID_SISWA_ANDI);

		expect(setelahAndi.anggotaIds).toEqual([ID_SISWA_ANDI]);
		expect(setelahAndi.ketuaId).toBe('');
		expect(awal.anggotaIds).toEqual([]);

		const setelahPutri = tambahAnggotaGrup(setelahAndi, ID_SISWA_PUTRI);
		expect(setelahPutri.anggotaIds).toEqual([ID_SISWA_ANDI, ID_SISWA_PUTRI]);

		const duplikat = tambahAnggotaGrup(setelahPutri, ID_SISWA_ANDI);
		expect(duplikat.anggotaIds).toEqual([ID_SISWA_ANDI, ID_SISWA_PUTRI]);
		expect(duplikat).not.toBe(setelahPutri);

		const kosong = tambahAnggotaGrup(setelahPutri, '   ');
		expect(kosong.anggotaIds).toEqual([ID_SISWA_ANDI, ID_SISWA_PUTRI]);
	});

	test('menghapus anggota non-ketua mempertahankan ketua dan menghapus ketua mengosongkan pilihan', () => {
		const awal = formValid();

		const tanpaPutri = hapusAnggotaGrup(awal, ID_SISWA_PUTRI);
		expect(tanpaPutri.anggotaIds).toEqual([ID_SISWA_ANDI]);
		expect(tanpaPutri.ketuaId).toBe(ID_SISWA_ANDI);

		const tanpaKetua = hapusAnggotaGrup(awal, ID_SISWA_ANDI);
		expect(tanpaKetua.anggotaIds).toEqual([ID_SISWA_PUTRI]);
		expect(tanpaKetua.ketuaId).toBe('');

		expect(awal.anggotaIds).toEqual([ID_SISWA_ANDI, ID_SISWA_PUTRI]);
		expect(awal.ketuaId).toBe(ID_SISWA_ANDI);
	});

	test('data valid menghasilkan input dengan anggota unik dan urutan tetap', () => {
		const result = parseBuatGrupPklForm(
			{
				...formValid(),
				mitraId: ` ${ID_MITRA_TELEKOM} `,
				anggotaIds: [ID_SISWA_ANDI, ID_SISWA_ANDI, ID_SISWA_PUTRI]
			},
			OPSI_GRUP
		);

		expect(result.errors).toEqual({});
		expect(result.data).toEqual({
			programKeahlian: 'Teknik Komputer dan Jaringan',
			mitraId: ID_MITRA_TELEKOM,
			tanggalMasuk: '2026-07-01',
			tanggalSelesai: '2026-12-31',
			anggotaIds: [ID_SISWA_ANDI, ID_SISWA_PUTRI],
			ketuaId: ID_SISWA_ANDI,
			guruId: ID_GURU_BAMBANG
		});
	});

	test('form kosong menampilkan error wajib untuk field utama', () => {
		const result = parseBuatGrupPklForm(createGrupPklFormValues(), OPSI_GRUP);

		expect(result.data).toBeNull();
		expect(result.errors).toEqual({
			programKeahlian: 'Program keahlian wajib dipilih.',
			mitraId: 'Lokasi PKL wajib dipilih.',
			tanggalMasuk: 'Tanggal masuk PKL wajib diisi.',
			tanggalSelesai: 'Tanggal selesai PKL wajib diisi.',
			anggotaIds: 'Pilih minimal satu anggota kelompok.',
			guruId: 'Guru pembimbing wajib dipilih.'
		});
	});

	test('program keahlian wajib dipilih dan harus valid', () => {
		const tanpaProgram = parseBuatGrupPklForm(
			{ ...formValid(), programKeahlian: '' },
			OPSI_GRUP
		);
		expect(tanpaProgram.data).toBeNull();
		expect(tanpaProgram.errors).toEqual({
			programKeahlian: 'Program keahlian wajib dipilih.'
		});

		const programAsing = parseBuatGrupPklForm(
			{ ...formValid(), programKeahlian: 'Program Fiktif' as never },
			OPSI_GRUP
		);
		expect(programAsing.data).toBeNull();
		expect(programAsing.errors).toEqual({
			programKeahlian: 'Program keahlian tidak valid.'
		});
	});

	test('menolak lokasi, anggota, dan guru yang tidak sesuai program keahlian', () => {
		const result = parseBuatGrupPklForm(
			{ ...formValid(), programKeahlian: 'Rekayasa Perangkat Lunak' },
			OPSI_GRUP
		);

		expect(result.data).toBeNull();
		expect(result.errors).toEqual({
			mitraId: 'Lokasi PKL tidak sesuai program keahlian.',
			anggotaIds: 'Ada anggota kelompok yang tidak sesuai program keahlian.',
			guruId: 'Guru pembimbing tidak sesuai program keahlian.'
		});
	});

	test('tanggal selesai tidak boleh lebih awal dari tanggal masuk', () => {
		const result = parseBuatGrupPklForm(
			{ ...formValid(), tanggalSelesai: '2026-06-30' },
			OPSI_GRUP
		);

		expect(result.data).toBeNull();
		expect(result.errors).toEqual({
			tanggalSelesai: 'Tanggal selesai PKL tidak boleh lebih awal dari tanggal masuk PKL.'
		});
	});

	test('ketua wajib dipilih dan harus berasal dari anggota terpilih', () => {
		const tanpaKetua = parseBuatGrupPklForm({ ...formValid(), ketuaId: '' }, OPSI_GRUP);
		expect(tanpaKetua.data).toBeNull();
		expect(tanpaKetua.errors).toEqual({
			ketuaId: 'Pilih ketua kelompok dari anggota terpilih.'
		});

		const ketuaLuar = parseBuatGrupPklForm(
			{ ...formValid(), ketuaId: 'id-siswa-lain' },
			OPSI_GRUP
		);
		expect(ketuaLuar.data).toBeNull();
		expect(ketuaLuar.errors).toEqual({
			ketuaId: 'Ketua kelompok harus berasal dari anggota terpilih.'
		});
	});

	test('menolak pilihan lokasi, anggota, atau guru yang tidak ada di opsi', () => {
		const result = parseBuatGrupPklForm(
			{
				...formValid(),
				mitraId: 'mitra-tidak-ada',
				anggotaIds: ['siswa-tidak-ada'],
				ketuaId: 'siswa-tidak-ada',
				guruId: 'guru-tidak-ada'
			},
			OPSI_GRUP
		);

		expect(result.data).toBeNull();
		expect(result.errors).toEqual({
			mitraId: 'Lokasi PKL tidak ditemukan.',
			anggotaIds: 'Ada anggota kelompok yang tidak ditemukan.',
			guruId: 'Guru pembimbing tidak ditemukan.'
		});
	});
});

describe('buat grup PKL baru', () => {
	test('membuat grup belum diverifikasi dengan id relasi yang sudah dievaluasi', () => {
		const input = formValid();
		const result = buatGrupPkl(input, OPSI_GRUP);
		const polaUuidV4 = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

		expect(polaUuidV4.test(result.id)).toBe(true);
		expect(result).toEqual({
			id: result.id,
			programKeahlian: 'Teknik Komputer dan Jaringan',
			status: 'Belum Diverifikasi',
			mitraId: ID_MITRA_TELEKOM,
			tanggalMasuk: '2026-07-01',
			tanggalSelesai: '2026-12-31',
			anggotaIds: [ID_SISWA_ANDI, ID_SISWA_PUTRI],
			ketuaId: ID_SISWA_ANDI,
			guruPembimbingId: ID_GURU_BAMBANG,
			mentor: { nama: '', phone: '' }
		});
		expect(input).toEqual(formValid());
	});

	test('menyimpan id anggota kedua saat dipilih sebagai ketua', () => {
		const result = buatGrupPkl({ ...formValid(), ketuaId: ID_SISWA_PUTRI }, OPSI_GRUP);

		expect(result.ketuaId).toBe(ID_SISWA_PUTRI);
		expect(result.anggotaIds).toEqual([ID_SISWA_ANDI, ID_SISWA_PUTRI]);
	});

	test('menolak input yang ketuanya bukan anggota terpilih', () => {
		expect(() =>
			buatGrupPkl({ ...formValid(), ketuaId: 'id-siswa-lain' }, OPSI_GRUP)
		).toThrow('Ketua kelompok harus berasal dari anggota terpilih.');
	});

	test('menolak lokasi, anggota, dan guru yang tidak sesuai program keahlian', () => {
		expect(() =>
			buatGrupPkl(
				{ ...formValid(), programKeahlian: 'Rekayasa Perangkat Lunak', guruId: ID_GURU_DEWI },
				OPSI_GRUP
			)
		).toThrow('Lokasi PKL tidak sesuai program keahlian.');

		expect(() =>
			buatGrupPkl(
				{
					...formValid(),
					programKeahlian: 'Rekayasa Perangkat Lunak',
					mitraId: ID_MITRA_RPL,
					guruId: ID_GURU_DEWI
				},
				OPSI_GRUP
			)
		).toThrow('Anggota kelompok tidak sesuai program keahlian.');

		expect(() =>
			buatGrupPkl(
				{
					...formValid(),
					programKeahlian: 'Rekayasa Perangkat Lunak',
					mitraId: ID_MITRA_RPL
				},
				OPSI_GRUP
			)
		).toThrow('Guru pembimbing tidak sesuai program keahlian.');
	});

	test('grup baru menambah total dan indikator belum diverifikasi pada ringkasan', () => {
		const grupBaru = buatGrupPkl(formValid(), OPSI_GRUP);
		const daftarBaru = [grupBaru, ...salinData()];

		expect(hitungRingkasanGrupPkl(daftarBaru)).toEqual({
			totalGrup: 9,
			sudahDiverifikasi: 4,
			belumDiverifikasi: 5
		});
		expect(
			idSaja(
				filterGrupPkl(daftarBaru, 'Putri Amelia', SEMUA_PROGRAM, SEMUA_STATUS, INITIAL_SISWA)
			)
		).toContain(grupBaru.id);
	});
});

describe('pencarian entitas grup PKL', () => {
	test('cariMitraGrup mengembalikan mitra berdasarkan id atau null', () => {
		expect(cariMitraGrup({ mitraId: ID_MITRA_TELEKOM }, INITIAL_MITRA)?.nama).toBe(
			'PT Telekomunikasi Indonesia Witel Makassar'
		);
		expect(cariMitraGrup({ mitraId: 'mitra-tidak-ada' }, INITIAL_MITRA)).toBeNull();
	});

	test('cariAnggotaGrup mengembalikan siswa sesuai urutan id dan mengabaikan id asing', () => {
		const grupTelekom = INITIAL_GRUP_PKL.find((grup) => grup.id === ID_TELEKOM);
		expect(grupTelekom).toBeDefined();
		expect(
			cariAnggotaGrup(grupTelekom ?? { anggotaIds: [] }, INITIAL_SISWA).map((siswa) => siswa.nama)
		).toEqual(['Andi Muhammad Fadli', 'Putri Amelia Sari', 'Fajar Nugroho']);

		expect(
			cariAnggotaGrup({ anggotaIds: [ID_SISWA_ANDI, 'siswa-tidak-ada'] }, INITIAL_SISWA).map(
				(siswa) => siswa.id
			)
		).toEqual([ID_SISWA_ANDI]);
	});

	test('cariKetuaGrup mengembalikan ketua berdasarkan id atau null', () => {
		const grupTelekom = INITIAL_GRUP_PKL.find((grup) => grup.id === ID_TELEKOM);
		expect(cariKetuaGrup(grupTelekom ?? { ketuaId: '' }, INITIAL_SISWA)?.nama).toBe(
			'Andi Muhammad Fadli'
		);
		expect(cariKetuaGrup({ ketuaId: '' }, INITIAL_SISWA)).toBeNull();
		expect(cariKetuaGrup({ ketuaId: 'siswa-tidak-ada' }, INITIAL_SISWA)).toBeNull();
	});

	test('formatPeriodeGrup memformat tanggal ISO menjadi tanggal Indonesia', () => {
		expect(
			formatPeriodeGrup({ tanggalMasuk: '2026-07-01', tanggalSelesai: '2026-12-31' })
		).toBe('1 Juli 2026 - 31 Desember 2026');
		expect(
			formatPeriodeGrup({ tanggalMasuk: 'tanggal-lama', tanggalSelesai: '2027-01-15' })
		).toBe('tanggal-lama - 15 Januari 2027');
	});
});
