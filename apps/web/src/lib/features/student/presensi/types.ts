export enum StatusPresensi {
	PresensiMasuk = 'Presensi Masuk',
	PresensiPulang = 'Presensi Pulang',
	Hadir = 'Hadir',
	Izin = 'Izin',
	Sakit = 'Sakit',
	Alpa = 'Alpa'
}

export type BuktiPresensi = {
	nama: string;
	tipe: string;
	ukuran: number;
};

export type LokasiPresensi = {
	latitude: number;
	longitude: number;
	accuracy: number;
};

export type RiwayatPresensi = {
	id: string;
	tanggal: string;
	tanggalLabel: string;
	status: StatusPresensi;
	jamMasuk?: string;
	jamPulang?: string;
	lokasiMasuk?: LokasiPresensi;
	lokasiPulang?: LokasiPresensi;
	jamPengajuan?: string;
	bukti?: BuktiPresensi;
};
