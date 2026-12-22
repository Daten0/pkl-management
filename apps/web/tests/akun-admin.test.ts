import { describe, expect, test } from 'bun:test';
import {
	INITIAL_ADMIN,
	SEMUA_STATUS,
	STATUS_ADMIN,
	STATUS_BADGE_CLASS
} from '../src/lib/features/admin/akun-admin/constants.ts';
import { filterAdmin, findAdminById } from '../src/lib/features/admin/akun-admin/utils/admin.ts';
import type { Admin } from '../src/lib/features/admin/akun-admin/types.ts';

function namaSaja(adminList: readonly Admin[]): string[] {
	return adminList.map((admin) => admin.nama);
}

describe('filter admin', () => {
	test('filter status Super Admin dan Admin menampilkan anggota yang tepat', () => {
		expect(namaSaja(filterAdmin(INITIAL_ADMIN, '', 'Super Admin'))).toEqual([
			'Andi Prasetyo',
			'Sri Wahyuni',
			'Ahmad Fauzi',
			'Indah Permata Sari',
			'Dedi Kurniawan'
		]);
		expect(namaSaja(filterAdmin(INITIAL_ADMIN, '', 'Admin'))).toEqual([
			'Joko Susilo',
			'Maya Puspita',
			'Ratna Dewi',
			'Bayu Nugroho',
			'Eko Setiawan',
			'Wulan Sari',
			'Nina Kurniasih'
		]);
	});

	test('menggabungkan pencarian nama dan filter status', () => {
		expect(namaSaja(filterAdmin(INITIAL_ADMIN, 'joko', 'Admin'))).toEqual(['Joko Susilo']);
		expect(namaSaja(filterAdmin(INITIAL_ADMIN, 'sri', 'Super Admin'))).toEqual(['Sri Wahyuni']);
		expect(filterAdmin(INITIAL_ADMIN, 'joko', 'Super Admin')).toEqual([]);
	});

	test('pencarian nama tidak peka huruf besar kecil dan mengabaikan spasi tepi', () => {
		expect(namaSaja(filterAdmin(INITIAL_ADMIN, '  ANDI  ', SEMUA_STATUS))).toEqual([
			'Andi Prasetyo'
		]);
		expect(namaSaja(filterAdmin(INITIAL_ADMIN, '  mAyA  ', SEMUA_STATUS))).toEqual([
			'Maya Puspita'
		]);
		expect(namaSaja(filterAdmin(INITIAL_ADMIN, 'wahyuni', SEMUA_STATUS))).toEqual([
			'Sri Wahyuni'
		]);
		expect(filterAdmin(INITIAL_ADMIN, '   ', SEMUA_STATUS)).toHaveLength(INITIAL_ADMIN.length);
	});

	test('filter Semua menampilkan seluruh admin', () => {
		expect(filterAdmin(INITIAL_ADMIN, '', SEMUA_STATUS)).toHaveLength(INITIAL_ADMIN.length);
	});

	test('pencarian yang tidak cocok menghasilkan daftar kosong', () => {
		expect(filterAdmin(INITIAL_ADMIN, 'tidak-ada-nama-ini', SEMUA_STATUS)).toEqual([]);
		expect(filterAdmin(INITIAL_ADMIN, 'andi', 'Admin')).toEqual([]);
	});

	test('tidak mengubah daftar sumber', () => {
		const daftar: Admin[] = [
			{
				id: '2f4b6d8a-1c3e-4a5b-9d7f-0e2c4a6b8d1f',
				nama: 'Andi Prasetyo',
				status: 'Super Admin'
			},
			{
				id: '7a9c1e3f-5b2d-4c6a-8e4f-2d0b6a8c1e3f',
				nama: 'Sri Wahyuni',
				status: 'Super Admin'
			}
		];

		const hasil = filterAdmin(daftar, 'andi', SEMUA_STATUS);

		expect(hasil).not.toBe(daftar);
		expect(hasil).toHaveLength(1);
		expect(daftar).toHaveLength(2);
		expect(namaSaja(daftar)).toEqual(['Andi Prasetyo', 'Sri Wahyuni']);
		expect(namaSaja(hasil)).toEqual(['Andi Prasetyo']);

		expect(filterAdmin(daftar, '', 'Admin')).toEqual([]);
		expect(daftar).toHaveLength(2);
	});
});

describe('data dummy admin', () => {
	test('setiap id berformat UUID v4 dan unik', () => {
		const polaUuidV4 = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
		const idUnik = new Set(INITIAL_ADMIN.map((admin) => admin.id));

		for (const admin of INITIAL_ADMIN) {
			expect(polaUuidV4.test(admin.id)).toBe(true);
		}
		expect(idUnik.size).toBe(INITIAL_ADMIN.length);
	});

	test('setiap nama unik dan tidak kosong', () => {
		const namaUnik = new Set(INITIAL_ADMIN.map((admin) => admin.nama));

		expect(namaUnik.size).toBe(INITIAL_ADMIN.length);
		for (const admin of INITIAL_ADMIN) {
			expect(admin.nama.trim().length).toBeGreaterThan(0);
		}
	});

	test('setiap status valid dan kedua status hadir', () => {
		for (const admin of INITIAL_ADMIN) {
			expect((STATUS_ADMIN as readonly string[]).includes(admin.status)).toBe(true);
		}

		const statusUnik = new Set(INITIAL_ADMIN.map((admin) => admin.status));
		expect(statusUnik.size).toBe(STATUS_ADMIN.length);
	});

	test('minimal empat Super Admin dan jumlah data berada antara 10 sampai 12', () => {
		expect(INITIAL_ADMIN.length).toBeGreaterThanOrEqual(10);
		expect(INITIAL_ADMIN.length).toBeLessThanOrEqual(12);

		const superAdmin = INITIAL_ADMIN.filter((admin) => admin.status === 'Super Admin');
		expect(superAdmin.length).toBeGreaterThanOrEqual(4);
	});

	test('setiap status memiliki kelas badge sendiri', () => {
		for (const status of STATUS_ADMIN) {
			expect(STATUS_BADGE_CLASS[status].length).toBeGreaterThan(0);
		}
	});
});

describe('cari admin berdasarkan id', () => {
	test('mengembalikan data admin yang sesuai untuk id yang dikenal', () => {
		const admin = findAdminById(INITIAL_ADMIN, '7a9c1e3f-5b2d-4c6a-8e4f-2d0b6a8c1e3f');

		expect(admin?.nama).toBe('Sri Wahyuni');
		expect(admin?.status).toBe('Super Admin');
	});

	test('setiap admin pada daftar dapat ditemukan melalui id-nya', () => {
		for (const admin of INITIAL_ADMIN) {
			expect(findAdminById(INITIAL_ADMIN, admin.id)?.id).toBe(admin.id);
		}
	});

	test('mengembalikan undefined untuk id yang tidak dikenal atau daftar kosong', () => {
		expect(findAdminById(INITIAL_ADMIN, 'id-tidak-ada')).toBeUndefined();
		expect(findAdminById([], '7a9c1e3f-5b2d-4c6a-8e4f-2d0b6a8c1e3f')).toBeUndefined();
	});
});
