import type { GambarDigital } from '../types.ts';

export const UKURAN_MAKS_GAMBAR = 2 * 1024 * 1024;

const TIPE_GAMBAR_DITERIMA = new Set(['image/jpeg', 'image/png']);

export function validasiGambar(berkas: Pick<File, 'type' | 'size'>): string {
	if (!TIPE_GAMBAR_DITERIMA.has(berkas.type)) {
		return 'Format berkas harus JPG atau PNG.';
	}

	if (berkas.size === 0) {
		return 'Berkas gambar kosong.';
	}

	if (berkas.size > UKURAN_MAKS_GAMBAR) {
		return 'Ukuran berkas maksimal 2 MB.';
	}

	return '';
}

function bacaDataUrl(berkas: Blob): Promise<string> {
	return new Promise((resolve, reject) => {
		const pembaca = new FileReader();

		pembaca.onload = () => {
			if (typeof pembaca.result === 'string') {
				resolve(pembaca.result);
			} else {
				reject(new Error('Berkas gambar tidak dapat dibaca.'));
			}
		};
		pembaca.onerror = () => reject(new Error('Berkas gambar tidak dapat dibaca.'));
		pembaca.readAsDataURL(berkas);
	});
}

export async function bacaGambar(berkas: File): Promise<GambarDigital> {
	const galat = validasiGambar(berkas);
	if (galat) throw new Error(galat);

	return {
		dataUrl: await bacaDataUrl(berkas),
		namaFile: berkas.name,
		ukuranByte: berkas.size
	};
}
