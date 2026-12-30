export const TINGKAT_KELAS = 'XII' as const;

export const NAMA_KELAS = ['TKJ', 'RPL', 'MM', 'DKV', 'AKL'] as const;

export type NamaKelas = (typeof NAMA_KELAS)[number];

export function isNamaKelas(value: string): value is NamaKelas {
	return (NAMA_KELAS as readonly string[]).includes(value);
}

export function formatKelas(nama: NamaKelas): string {
	return `${TINGKAT_KELAS} ${nama}`;
}
