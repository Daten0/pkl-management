import { DAFTAR_UKURAN_KERTAS } from '../constants.ts';
import type { IdUkuranKertas, UkuranKertas } from '../types.ts';

export function cariUkuranKertas(id: IdUkuranKertas): UkuranKertas {
	return DAFTAR_UKURAN_KERTAS.find((ukuran) => ukuran.id === id) ?? DAFTAR_UKURAN_KERTAS[0]!;
}

export function formatUkuranKertas(id: IdUkuranKertas): string {
	const ukuran = cariUkuranKertas(id);
	return `${ukuran.label} · ${ukuran.lebarMm} × ${ukuran.tinggiMm} mm`;
}
