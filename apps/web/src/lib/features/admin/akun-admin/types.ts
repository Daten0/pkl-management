import type { StatusAdmin } from './constants.ts';

export type Admin = {
	id: string;
	nama: string;
	status: StatusAdmin;
};

export type FilterStatus = 'Semua' | StatusAdmin;

export type DialogState = { type: 'tutup' } | { type: 'hapus'; admin: Admin };
