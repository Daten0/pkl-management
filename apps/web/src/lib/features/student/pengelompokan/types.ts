import type { NamaKelas } from '#lib/utils/kelas.ts';

export enum MemberStatus {
	Bergabung = 'Bergabung',
	Pending = 'Pending',
	Ditolak = 'Ditolak'
}

export type StatusPengajuan = 'Belum Dikirim' | 'Pending' | 'Diverifikasi' | 'Dibatalkan';

export type GuruPembimbing = {
	nama: string;
	nip: string;
	phone: string;
};

export type Student = {
	nisn: string;
	nama: string;
	kelas: NamaKelas;
	program: string;
};

export type Member = Student & {
	status: MemberStatus;
};

export type MitraPkl = {
	id: string;
	namaTempat: string;
	kompetensiKeahlian: string;
	alamat: string;
};
