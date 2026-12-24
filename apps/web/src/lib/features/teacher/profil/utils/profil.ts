import type { ProgramKeahlian } from '../constants.ts';

const POLA_NIP = /^\d{18}$/;

export function isValidNip(nilai: string): boolean {
	return POLA_NIP.test(nilai);
}

export function toggleProgramKeahlian(
	selected: readonly ProgramKeahlian[],
	program: ProgramKeahlian
): ProgramKeahlian[] {
	if (selected.includes(program)) {
		return selected.filter((item) => item !== program);
	}

	return [...selected, program];
}
