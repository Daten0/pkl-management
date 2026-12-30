import type { StatusAdmin } from '#lib/features/admin/akun-admin/index.ts';

export interface AdminProfile {
	username: string;
	status: StatusAdmin;
}

export type AdminProfileField = 'username';
