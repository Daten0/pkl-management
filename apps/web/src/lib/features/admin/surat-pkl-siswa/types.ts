export interface GambarDigital {
	dataUrl: string;
	namaFile: string;
	ukuranByte: number;
}

export interface TahunPelajaran {
	awal: string;
	akhir: string;
}

export type IdUkuranKertas = 'A4' | 'F4' | 'F4_VARIAN';

export interface UkuranKertas {
	id: IdUkuranKertas;
	label: string;
	lebarMm: number;
	tinggiMm: number;
}

export interface PengaturanSurat {
	nomorUrutSurat: string;
	tahunPelajaran: TahunPelajaran;
	namaPenandatangan: string;
	jabatanPenandatangan: string;
	nipPenandatangan: string;
	ukuranKertas: IdUkuranKertas;
	logoKiri: GambarDigital | null;
	logoKanan: GambarDigital | null;
	ttd: GambarDigital | null;
}

export type FieldTeksSurat =
	| 'namaPenandatangan'
	| 'jabatanPenandatangan'
	| 'nipPenandatangan';

export type FieldTahunPelajaran = keyof TahunPelajaran;

export type FieldGambarSurat = 'logoKiri' | 'logoKanan' | 'ttd';
