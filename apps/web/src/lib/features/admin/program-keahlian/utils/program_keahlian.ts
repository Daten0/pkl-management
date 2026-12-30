import { SEMUA_STATUS, STATUS_PROGRAM } from '../constants.ts';
import type {
	FilterStatus,
	ProgramKeahlian,
	ProgramKeahlianFormErrors,
	ProgramKeahlianFormResult,
	ProgramKeahlianFormValues,
	StatusProgram
} from '../types.ts';

export function filterProgramKeahlian(
	programList: readonly ProgramKeahlian[],
	status: FilterStatus
): ProgramKeahlian[] {
	return programList.filter((program) => status === SEMUA_STATUS || program.status === status);
}

export function isStatusProgram(value: string): value is StatusProgram {
	return (STATUS_PROGRAM as readonly string[]).includes(value);
}

export function createProgramKeahlianFormValues(
	program?: ProgramKeahlian | null
): ProgramKeahlianFormValues {
	return {
		nama: program?.nama ?? '',
		status: program?.status ?? 'Aktif'
	};
}

export function parseProgramKeahlianForm(
	values: ProgramKeahlianFormValues
): ProgramKeahlianFormResult {
	const errors: ProgramKeahlianFormErrors = {};

	const nama = values.nama.trim();
	if (!nama) {
		errors.nama = 'Nama program keahlian wajib diisi.';
	}

	const statusValue = values.status;
	const statusValid = isStatusProgram(statusValue);
	if (!statusValid) {
		errors.status = 'Pilih status yang valid.';
	}

	if (Object.keys(errors).length > 0 || !statusValid) {
		return { data: null, errors };
	}

	return { data: { nama, status: statusValue }, errors };
}

export function generateProgramKeahlianId(): string {
	if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
		return crypto.randomUUID();
	}

	return `program-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}
