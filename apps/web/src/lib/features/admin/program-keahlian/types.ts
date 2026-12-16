export type StatusProgram = 'Aktif' | 'Non-Aktif';

export type ProgramKeahlian = {
	id: string;
	nama: string;
	status: StatusProgram;
};

export type ProgramKeahlianInput = {
	nama: string;
	status: StatusProgram;
};

export type FilterStatus = 'Semua' | StatusProgram;

export type DialogState =
	| { type: 'tutup' }
	| { type: 'tambah' }
	| { type: 'edit'; program: ProgramKeahlian }
	| { type: 'hapus'; program: ProgramKeahlian };

export type ProgramKeahlianFormValues = {
	nama: string;
	status: StatusProgram | '';
};

export type ProgramKeahlianFormField = keyof ProgramKeahlianFormValues;

export type ProgramKeahlianFormErrors = Partial<Record<ProgramKeahlianFormField, string>>;

export type ProgramKeahlianFormResult = {
	data: ProgramKeahlianInput | null;
	errors: ProgramKeahlianFormErrors;
};
