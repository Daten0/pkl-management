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
	buatGrupPkl,
	cariGuruPembimbing,
	createGrupPklFormValues,
	filterGrupPkl,
	filterOpsiPencarian,
	hapusAnggotaGrup,
	hapusGrup,
	hitungRingkasanGrupPkl,
	parseBuatGrupPklForm,
	pilihGuruPembimbing,
	saringGuruUntukProgram,
	saringOpsiGrupPerProgram,
	tambahAnggotaGrup,
	ubahStatusGrup,
	validasiGuruPembimbing,
	verifikasiGrupPkl
} from '../src/lib/features/admin/grup-pkl/utils/grup_pkl.ts';
import { INITIAL_MITRA } from '../src/lib/features/admin/mitra-lokasi/constants.ts';

const ID_TELEKOM = 'c32d3091-26f9-492c-b700-aeea250b1a11';
const ID_SOLUSI = '5c7729e2-17f1-4ea4-818d-3c543d425ca6';
const ID_DIGITAL = '25e5ac4a-a5b3-4e15-8eb8-f0718717821a';
const ID_STUDIO = '3fd0f7f1-898e-4751-a616-ee184592ff96';
const ID_KAP = '68630e25-1abc-47c5-9dd2-be9c6facb84a';
const ID_DISKOMINFO = '2f2133d5-7cce-4c00-a96a-aa65067558fc';
const ID_PELINDO = '2732c8f3-710d-45e7-9db7-81596ab5171d';
const ID_RUMAH = 'e451f710-55d0-482d-9259-d2ddb3baab88';

const ID_MITRA_TELEKOM = 'mitra-001';
const ID_MITRA_RPL = 'mitra-003';
const ID_SISWA_ANDI = '3f6c1a2b-7d4e-4c8f-9a1b-2d3e4f5a6b7c';
const ID_SISWA_PUTRI = '9d1f3b5c-7a9e-4c1d-8f2b-4e6a8c0d2f5b';
const ID_GURU_BAMBANG = '6b1e4f2a-8c3d-4a7b-9e5f-1d2c3b4a5e6f';
const ID_GURU_DEWI = 'a7c2e9d4-3f1b-4b6c-8d2e-5f7a9c1b3d4e';
const ID_GURU_LESTARI = '9c3e7a1f-2b4d-4f5a-8e6c-0a2c4e6b8d1f';

const OPSI_GRUP: OpsiGrupPkl = {
	mitraList: INITIAL_MITRA,
	siswaList: INITIAL_SISWA,
	guruList: INITIAL_GURU
};

function idSaja(grupList: readonly GrupPkl[]): string[] {
	return grupList.map((grup) => grup.id);
}

function salinData(): GrupPkl[] {
	return INITIAL_GRUP_PKL.map((grup) => ({ ...grup, anggota: [...grup.anggota] }));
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
		expect(idSaja(filterGrupPkl(INITIAL_GRUP_PKL, 'c32d3091', SEMUA_PROGRAM, SEMUA_STATUS))).toEqual([
			ID_TELEKOM
		]);
		expect(
			idSaja(
				filterGrupPkl(INITIAL_GRUP_PKL, '  C32D3091-26F9-492C  ', SEMUA_PROGRAM, SEMUA_STATUS)
			)
		).toEqual([ID_TELEKOM]);
		expect(
			idSaja(
				filterGrupPkl(
					INITIAL_GRUP_PKL,
					'5C7729E2-17F1-4EA4-818D-3C543D425CA6',
					SEMUA_PROGRAM,
					SEMUA_STATUS
				)
			)
		).toEqual([ID_SOLUSI]);
	});

	test('mencocokkan nama anggota sebagian, case-insensitive, dan mengabaikan spasi tepi', () => {
		expect(
			idSaja(
				filterGrupPkl(INITIAL_GRUP_PKL, '  AYU  ', SEMUA_PROGRAM, SEMUA_STATUS)
			)
		).toEqual([ID_DIGITAL, ID_RUMAH]);

		expect(
			idSaja(
				filterGrupPkl(INITIAL_GRUP_PKL, '  rizky ramadhan  ', SEMUA_PROGRAM, SEMUA_STATUS)
			)
		).toEqual([ID_SOLUSI, ID_STUDIO]);

		expect(
			idSaja(
				filterGrupPkl(INITIAL_GRUP_PKL, 'Muhammad Rizky', SEMUA_PROGRAM, SEMUA_STATUS)
			)
		).toEqual([ID_DIGITAL]);
	});

	test('menggabungkan pencarian, program keahlian, dan status dengan AND', () => {
		expect(
			idSaja(
				filterGrupPkl(
					INITIAL_GRUP_PKL,
					'Ayu',
					'Rekayasa Perangkat Lunak',
					'Belum Diverifikasi'
				)
			)
		).toEqual([ID_RUMAH]);

		expect(
			idSaja(
				filterGrupPkl(
					INITIAL_GRUP_PKL,
					'rizky',
					'Rekayasa Perangkat Lunak',
					'Sudah Diverifikasi'
				)
			)
		).toEqual([ID_DIGITAL]);

		expect(
			idSaja(
				filterGrupPkl(
					INITIAL_GRUP_PKL,
					'rizky',
					'Teknik Komputer dan Jaringan',
					SEMUA_STATUS
				)
			)
		).toEqual([ID_SOLUSI]);

		expect(
			idSaja(
				filterGrupPkl(
					INITIAL_GRUP_PKL,
					'',
					'Teknik Komputer dan Jaringan',
					'Sudah Diverifikasi'
				)
			)
		).toEqual([ID_TELEKOM, ID_PELINDO]);

		expect(
			idSaja(filterGrupPkl(INITIAL_GRUP_PKL, '', SEMUA_PROGRAM, 'Belum Diverifikasi'))
		).toEqual([ID_SOLUSI, ID_STUDIO, ID_DISKOMINFO, ID_RUMAH]);
	});

	test('pencarian tanpa hasil menghasilkan daftar kosong dan reset mengembalikan semua data', () => {
		const kosong = filterGrupPkl(
			INITIAL_GRUP_PKL,
			'tidak-ada-yang-cocok',
			SEMUA_PROGRAM,
			SEMUA_STATUS
		);
		expect(kosong).toEqual([]);

		expect(
			filterGrupPkl(INITIAL_GRUP_PKL, 'Ayu', 'Multimedia', SEMUA_STATUS)
		).toEqual([]);

		const setelahReset = filterGrupPkl(
			INITIAL_GRUP_PKL,
			'',
			SEMUA_PROGRAM,
			SEMUA_STATUS
		);
		expect(setelahReset).toHaveLength(INITIAL_GRUP_PKL.length);
	});

	test('tidak mengubah daftar sumber', () => {
		const sumber = salinData();
		const hasil = filterGrupPkl(sumber, 'Ayu', SEMUA_PROGRAM, SEMUA_STATUS);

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

describe('ubah status grup PKL', () => {
	test('verifikasi mengubah grup belum diverifikasi menjadi sudah diverifikasi', () => {
		const sumber = salinData();
		const hasil = ubahStatusGrup(sumber, ID_SOLUSI, 'Sudah Diverifikasi');

		expect(hasil).not.toBe(sumber);
		expect(hasil).toHaveLength(sumber.length);
		expect(hasil.find((grup) => grup.id === ID_SOLUSI)?.status).toBe('Sudah Diverifikasi');
		for (const grup of hasil) {
			if (grup.id === ID_SOLUSI) continue;
			expect(grup.status).toBe(sumber.find((asal) => asal.id === grup.id)?.status);
		}
		expect(sumber.find((grup) => grup.id === ID_SOLUSI)?.status).toBe('Belum Diverifikasi');
	});

	test('batal verifikasi mengubah grup sudah diverifikasi menjadi belum diverifikasi', () => {
		const sumber = salinData();
		const hasil = ubahStatusGrup(sumber, ID_DIGITAL, 'Belum Diverifikasi');

		expect(hasil).not.toBe(sumber);
		expect(hasil).toHaveLength(sumber.length);
		expect(hasil.find((grup) => grup.id === ID_DIGITAL)?.status).toBe('Belum Diverifikasi');
		for (const grup of hasil) {
			if (grup.id === ID_DIGITAL) continue;
			expect(grup.status).toBe(sumber.find((asal) => asal.id === grup.id)?.status);
		}
		expect(sumber.find((grup) => grup.id === ID_DIGITAL)?.status).toBe('Sudah Diverifikasi');
	});

	test('id yang tidak dikenal tidak mengubah status grup mana pun', () => {
		const sumber = salinData();
		const hasil = ubahStatusGrup(sumber, 'id-tidak-dikenal', 'Sudah Diverifikasi');

		expect(hasil).not.toBe(sumber);
		expect(hasil.map((grup) => grup.status)).toEqual(sumber.map((grup) => grup.status));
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
		expect(saringGuruUntukProgram('Teknik Komputer dan Jaringan', INITIAL_GURU).map((guru) => guru.nama)).toEqual([
			'Bambang Sutrisno',
			'Dewi Kartika Sari',
			'Yusuf Maulana',
			'Rudi Hartono'
		]);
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

	test('guru yang sama boleh ditetapkan pada lebih dari satu grup', () => {
		const sumber = salinData();
		const pertama = pilihGuruPembimbing(sumber, ID_SOLUSI, ID_GURU_DEWI, INITIAL_GURU);
		expect(pertama.error).toBeNull();

		const kedua = pilihGuruPembimbing(
			pertama.data ?? [],
			ID_TELEKOM,
			ID_GURU_DEWI,
			INITIAL_GURU
		);
		expect(kedua.error).toBeNull();
		expect(kedua.data?.find((grup) => grup.id === ID_SOLUSI)?.guruPembimbingId).toBe(ID_GURU_DEWI);
		expect(kedua.data?.find((grup) => grup.id === ID_TELEKOM)?.guruPembimbingId).toBe(ID_GURU_DEWI);
	});

	test('mengubah guru pada grup sudah diverifikasi mempertahankan status', () => {
		const sumber = salinData();
		const hasil = pilihGuruPembimbing(sumber, ID_DIGITAL, ID_GURU_LESTARI, INITIAL_GURU);

		expect(hasil.error).toBeNull();
		expect(hasil.data?.find((grup) => grup.id === ID_DIGITAL)).toMatchObject({
			guruPembimbingId: ID_GURU_LESTARI,
			status: 'Sudah Diverifikasi'
		});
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

	test('menolak perubahan guru untuk grup yang tidak ditemukan', () => {
		const hasil = pilihGuruPembimbing(salinData(), 'grup-tidak-ada', ID_GURU_BAMBANG, INITIAL_GURU);

		expect(hasil.data).toBeNull();
		expect(hasil.error).toBe('Grup PKL tidak ditemukan.');
	});

	test('validasi guru pembimbing membedakan guru kosong, hilang, dan salah program', () => {
		expect(
			validasiGuruPembimbing({ programKeahlian: 'Teknik Komputer dan Jaringan', guruPembimbingId: null }, INITIAL_GURU)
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

describe('verifikasi grup PKL dengan guru pembimbing', () => {
	test('menolak verifikasi grup yang belum memiliki guru pembimbing', () => {
		const sumber = salinData();
		const hasil = verifikasiGrupPkl(sumber, ID_SOLUSI, INITIAL_GURU);

		expect(hasil.data).toBeNull();
		expect(hasil.error).toBe('Guru pembimbing wajib ditetapkan sebelum verifikasi.');
		expect(sumber.find((grup) => grup.id === ID_SOLUSI)?.status).toBe('Belum Diverifikasi');
	});

	test('menolak verifikasi bila guru tidak sesuai program keahlian', () => {
		const sumber = salinData().map((grup) =>
			grup.id === ID_SOLUSI ? { ...grup, guruPembimbingId: ID_GURU_LESTARI } : grup
		);
		const hasil = verifikasiGrupPkl(sumber, ID_SOLUSI, INITIAL_GURU);

		expect(hasil.data).toBeNull();
		expect(hasil.error).toBe('Guru pembimbing tidak sesuai program keahlian.');
	});

	test('memverifikasi grup yang sudah memiliki guru valid tanpa mengubah guru', () => {
		const sumber = salinData();
		const hasil = verifikasiGrupPkl(sumber, ID_STUDIO, INITIAL_GURU);

		expect(hasil.error).toBeNull();
		expect(hasil.data?.find((grup) => grup.id === ID_STUDIO)).toMatchObject({
			status: 'Sudah Diverifikasi',
			guruPembimbingId: 'e4b8a1c6-7d3f-4d9e-b2c4-6a8e0f2d4b6c'
		});
		expect(sumber.find((grup) => grup.id === ID_STUDIO)?.status).toBe('Belum Diverifikasi');
	});

	test('berhasil memverifikasi setelah guru ditetapkan terlebih dahulu', () => {
		const sumber = salinData();
		const setelahPilih = pilihGuruPembimbing(sumber, ID_SOLUSI, ID_GURU_BAMBANG, INITIAL_GURU);
		expect(setelahPilih.error).toBeNull();

		const hasil = verifikasiGrupPkl(setelahPilih.data ?? [], ID_SOLUSI, INITIAL_GURU);
		expect(hasil.error).toBeNull();
		expect(hasil.data?.find((grup) => grup.id === ID_SOLUSI)).toMatchObject({
			status: 'Sudah Diverifikasi',
			guruPembimbingId: ID_GURU_BAMBANG
		});
	});

	test('menolak verifikasi untuk grup yang tidak ditemukan', () => {
		const hasil = verifikasiGrupPkl(salinData(), 'grup-tidak-ada', INITIAL_GURU);

		expect(hasil.data).toBeNull();
		expect(hasil.error).toBe('Grup PKL tidak ditemukan.');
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
	test('berisi 8 grup dengan UUID v4 unik, status campuran, dan satu pengajuan siswa tanpa guru', () => {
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
			expect(grup.anggota.length).toBeGreaterThan(1);
			expect(grup.anggota).toContain(grup.ketua);
			expect(INITIAL_MITRA.some((mitra) => mitra.id === grup.mitraId)).toBe(true);
			if (grup.guruPembimbingId !== null) {
				const guru = INITIAL_GURU.find((item) => item.id === grup.guruPembimbingId);
				expect(guru?.programKeahlian.includes(grup.programKeahlian)).toBe(true);
			}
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

	test('perubahan status memindahkan hitungan tanpa mengubah total', () => {
		const setelahVerifikasi = ubahStatusGrup(
			INITIAL_GRUP_PKL,
			ID_DISKOMINFO,
			'Sudah Diverifikasi'
		);
		expect(hitungRingkasanGrupPkl(setelahVerifikasi)).toEqual({
			totalGrup: 8,
			sudahDiverifikasi: 5,
			belumDiverifikasi: 3
		});

		const setelahBatal = ubahStatusGrup(INITIAL_GRUP_PKL, ID_TELEKOM, 'Belum Diverifikasi');
		expect(hitungRingkasanGrupPkl(setelahBatal)).toEqual({
			totalGrup: 8,
			sudahDiverifikasi: 3,
			belumDiverifikasi: 5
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
		const opsiSiswa: OpsiPencarianGrup[] = tkj.siswaList.map((siswa) => ({
			id: siswa.id,
			label: `${siswa.nis} — ${siswa.nama} (${siswa.kelas})`,
			teksCari: `${siswa.nama} ${siswa.nis} ${siswa.kelas}`
		}));

		expect(filterOpsiPencarian(opsiMitra, '  digital ').map((item) => item.id)).toEqual([
			'mitra-003'
		]);
		expect(filterOpsiPencarian(opsiMitra, 'tidak-ada')).toEqual([]);

		expect(filterOpsiPencarian(opsiSiswa, '0051234506').map((item) => item.id)).toEqual([
			ID_SISWA_PUTRI
		]);
		expect(filterOpsiPencarian(opsiSiswa, 'andi').map((item) => item.id)).toEqual([
			ID_SISWA_ANDI
		]);
		expect(filterOpsiPencarian(opsiSiswa, 'xi tkj').map((item) => item.id)).toEqual([
			ID_SISWA_PUTRI
		]);

		const semua = filterOpsiPencarian(opsiSiswa, '   ');
		expect(semua).not.toBe(opsiSiswa);
		expect(semua.map((item) => item.id)).toEqual([
			ID_SISWA_ANDI,
			ID_SISWA_PUTRI,
			'5e7a9c1d-3f5b-4c7e-9a1c-3e5b7d9f0a2c'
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
	test('membuat grup belum diverifikasi dengan data lokasi, tanggal, ketua, dan anggota hasil resolusi', () => {
		const input = formValid();
		const result = buatGrupPkl(input, OPSI_GRUP);
		const polaUuidV4 = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

		expect(polaUuidV4.test(result.id)).toBe(true);
		expect(result).toEqual({
			id: result.id,
			namaLokasiPkl: 'PT Telekomunikasi Indonesia Witel Makassar',
			programKeahlian: 'Teknik Komputer dan Jaringan',
			status: 'Belum Diverifikasi',
			anggota: ['Andi Muhammad Fadli', 'Putri Amelia Sari'],
			mitraId: ID_MITRA_TELEKOM,
			tanggalMasuk: '2026-07-01',
			tanggalSelesai: '2026-12-31',
			ketua: 'Andi Muhammad Fadli',
			guruPembimbingId: ID_GURU_BAMBANG
		});
		expect(input).toEqual(formValid());
	});

	test('menyimpan nama anggota kedua saat dipilih sebagai ketua', () => {
		const result = buatGrupPkl({ ...formValid(), ketuaId: ID_SISWA_PUTRI }, OPSI_GRUP);

		expect(result.ketua).toBe('Putri Amelia Sari');
		expect(result.anggota).toEqual(['Andi Muhammad Fadli', 'Putri Amelia Sari']);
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
			idSaja(filterGrupPkl(daftarBaru, 'Putri Amelia', SEMUA_PROGRAM, SEMUA_STATUS))
		).toContain(grupBaru.id);
	});
});
