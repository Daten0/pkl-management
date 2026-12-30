export type NotifikasiGrupBelumVerifikasi = {
	jenis: 'grup-belum-verifikasi';
	id: string;
	namaGrup: string;
	programKeahlian: string;
	namaMitra: string;
	diajukanPada: string;
};

export type NotifikasiKontrakKedaluwarsa = {
	jenis: 'kontrak-kedaluwarsa';
	id: string;
	namaMitra: string;
	alamat: string;
	berakhirPada: string;
};

export type NotifikasiAksi = NotifikasiGrupBelumVerifikasi | NotifikasiKontrakKedaluwarsa;
