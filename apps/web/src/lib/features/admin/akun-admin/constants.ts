import type { Admin } from './types.ts';

export const STATUS_ADMIN = ['Super Admin', 'Admin'] as const;

export type StatusAdmin = (typeof STATUS_ADMIN)[number];

export const SEMUA_STATUS = 'Semua' as const;

export const PAGE_SIZE = 5;
export const MAX_PAGE_BUTTONS = 5;

export const PASSWORD_MIN_LENGTH = 8;

export const STATUS_BADGE_CLASS: Record<StatusAdmin, string> = {
	'Super Admin': 'bg-green-100 text-green-800',
	Admin: 'bg-blue-100 text-blue-800'
};

export const INITIAL_ADMIN: readonly Admin[] = [
	{
		id: '2f4b6d8a-1c3e-4a5b-9d7f-0e2c4a6b8d1f',
		nama: 'Andi Prasetyo',
		status: 'Super Admin'
	},
	{
		id: '7a9c1e3f-5b2d-4c6a-8e4f-2d0b6a8c1e3f',
		nama: 'Sri Wahyuni',
		status: 'Super Admin'
	},
	{
		id: 'b3d5f7a9-2c4e-4b6d-9f1a-3e5c7a9b2d4f',
		nama: 'Joko Susilo',
		status: 'Admin'
	},
	{
		id: 'e6a8c0d2-4f3b-4d5e-a1c7-9b3d5f7a0c2e',
		nama: 'Maya Puspita',
		status: 'Admin'
	},
	{
		id: '1c3e5a7b-9d2f-4e6a-8b4c-6d0e2f4a8c1b',
		nama: 'Ahmad Fauzi',
		status: 'Super Admin'
	},
	{
		id: '9f1b3d5e-7a2c-4c4d-9e6f-1a3b5c7d9e0f',
		nama: 'Ratna Dewi',
		status: 'Admin'
	},
	{
		id: '4d6f8a0b-2c4e-4a6c-8d0e-2f4a6c8e0b1d',
		nama: 'Bayu Nugroho',
		status: 'Admin'
	},
	{
		id: 'c2e4a6b8-0d1f-4f3a-9b5c-7e9a1c3d5f7b',
		nama: 'Indah Permata Sari',
		status: 'Super Admin'
	},
	{
		id: '5b7d9f1a-3c5e-4b7d-a9f1-3c5e7a9b1d3f',
		nama: 'Eko Setiawan',
		status: 'Admin'
	},
	{
		id: 'a8c0e2f4-6b1d-4d2e-8f4a-0c2e4a6b8d0f',
		nama: 'Wulan Sari',
		status: 'Admin'
	},
	{
		id: '3e5a7c9b-1d3f-4e5a-9c1e-3f5a7c9b1d3e',
		nama: 'Dedi Kurniawan',
		status: 'Super Admin'
	},
	{
		id: 'f0a2c4e6-8b1d-4a3c-9e5f-7a9c1e3d5b7f',
		nama: 'Nina Kurniasih',
		status: 'Admin'
	}
];
