import { SEMUA_STATUS } from '../constants.ts';
import type { Admin, FilterStatus } from '../types.ts';

export function filterAdmin(
	adminList: readonly Admin[],
	query: string,
	status: FilterStatus
): Admin[] {
	const normalizedQuery = query.trim().toLowerCase();

	return adminList.filter((admin) => {
		if (status !== SEMUA_STATUS && admin.status !== status) {
			return false;
		}

		if (normalizedQuery && !admin.nama.toLowerCase().includes(normalizedQuery)) {
			return false;
		}

		return true;
	});
}

export function findAdminById(adminList: readonly Admin[], id: string): Admin | undefined {
	return adminList.find((admin) => admin.id === id);
}
