import type { ProgramKeahlian, StatusProgram } from './types.ts';

export const STATUS_PROGRAM: readonly StatusProgram[] = ['Aktif', 'Non-Aktif'];

export const SEMUA_STATUS = 'Semua' as const;

export const PAGE_SIZE = 5;
export const MAX_PAGE_BUTTONS = 5;

export const INITIAL_PROGRAM_KEAHLIAN: readonly ProgramKeahlian[] = [
	{
		id: 'program-001',
		nama: 'Teknik Komputer dan Jaringan',
		status: 'Aktif'
	},
	{
		id: 'program-002',
		nama: 'Rekayasa Perangkat Lunak',
		status: 'Aktif'
	},
	{
		id: 'program-003',
		nama: 'Multimedia',
		status: 'Aktif'
	},
	{
		id: 'program-004',
		nama: 'Desain Komunikasi Visual',
		status: 'Aktif'
	},
	{
		id: 'program-005',
		nama: 'Akuntansi dan Keuangan Lembaga',
		status: 'Aktif'
	},
	{
		id: 'program-006',
		nama: 'Teknik Kendaraan Ringan Otomotif',
		status: 'Aktif'
	},
	{
		id: 'program-007',
		nama: 'Teknik dan Bisnis Sepeda Motor',
		status: 'Non-Aktif'
	},
	{
		id: 'program-008',
		nama: 'Teknik Pemesinan',
		status: 'Aktif'
	},
	{
		id: 'program-009',
		nama: 'Teknik Pengelasan',
		status: 'Non-Aktif'
	},
	{
		id: 'program-010',
		nama: 'Tata Boga',
		status: 'Aktif'
	},
	{
		id: 'program-011',
		nama: 'Tata Busana',
		status: 'Non-Aktif'
	},
	{
		id: 'program-012',
		nama: 'Agribisnis Tanaman Pangan dan Hortikultura',
		status: 'Aktif'
	}
];
