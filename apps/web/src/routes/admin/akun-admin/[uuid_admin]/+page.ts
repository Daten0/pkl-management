import { INITIAL_ADMIN } from '#lib/features/admin/akun-admin/index.ts';

export const entries = () => INITIAL_ADMIN.map((admin) => ({ uuid_admin: admin.id }));
