<script lang="ts">
	import type {
		FieldGambarSurat,
		FieldTeksSurat,
		GambarDigital,
		IdUkuranKertas,
		PengaturanSurat,
		TahunPelajaran
	} from '../types.ts';
	import { validasiAngka, validasiWajib } from '../utils/validasi.ts';
	import SuratPklFieldGambar from './surat_pkl_field_gambar.svelte';
	import SuratPklFieldNomor from './surat_pkl_field_nomor.svelte';
	import SuratPklFieldTahunPelajaran from './surat_pkl_field_tahun_pelajaran.svelte';
	import SuratPklFieldTeks from './surat_pkl_field_teks.svelte';
	import SuratPklFieldUkuranKertas from './surat_pkl_field_ukuran_kertas.svelte';

	let {
		pengaturan,
		tanggalSurat,
		onSimpanTeks,
		onSimpanNomorUrut,
		onSimpanTahunPelajaran,
		onSimpanGambar,
		onSimpanKertas
	}: {
		pengaturan: PengaturanSurat;
		tanggalSurat: Date | null;
		onSimpanTeks: (field: FieldTeksSurat, nilai: string) => void;
		onSimpanNomorUrut: (nilai: string) => void;
		onSimpanTahunPelajaran: (nilai: TahunPelajaran) => void;
		onSimpanGambar: (field: FieldGambarSurat, gambar: GambarDigital | null) => void;
		onSimpanKertas: (nilai: IdUkuranKertas) => void;
	} = $props();

	function validasiJabatan(nilai: string): string {
		return validasiWajib('Jabatan penandatangan', nilai);
	}

	function validasiNip(nilai: string): string {
		return validasiAngka('NIP penandatangan', nilai);
	}
</script>

<div class="rounded-xl border border-[#e6d9cc] bg-white p-4 shadow-sm sm:p-5 print:hidden">
	<div class="border-b border-[#e6d9cc] pb-3">
		<h2 class="text-base font-semibold text-[#6f4e37] sm:text-lg">Pengaturan surat</h2>
		<p class="mt-1 text-xs leading-relaxed text-[#8c6b54]">
			Gunakan tombol ubah pada setiap field. Perubahan baru tampil di pratinjau setelah Simpan dan
			belum disimpan ke basis data.
		</p>
	</div>

	<div class="divide-y divide-[#e6d9cc]">
		<div class="py-4 first:pt-4 last:pb-0">
			<SuratPklFieldNomor
				id="surat-nomor"
				label="Nomor Surat"
				keterangan="Hanya nomor urut yang dapat diubah. Bulan Romawi dan tahun mengikuti tanggal sekarang."
				nilai={pengaturan.nomorUrutSurat}
				{tanggalSurat}
				onSimpan={onSimpanNomorUrut}
			/>
		</div>

		<div class="py-4 last:pb-0">
			<SuratPklFieldTahunPelajaran
				id="surat-tahun-pelajaran"
				label="Tahun Pelajaran"
				keterangan="Kedua tahun tampil di badan surat sebagai Tahun Pelajaran."
				nilai={pengaturan.tahunPelajaran}
				onSimpan={onSimpanTahunPelajaran}
			/>
		</div>

		<div class="py-4 last:pb-0">
			<SuratPklFieldUkuranKertas
				id="surat-ukuran-kertas"
				label="Ukuran kertas"
				keterangan="Dipakai oleh pratinjau di layar dan hasil cetak atau simpan PDF."
				nilai={pengaturan.ukuranKertas}
				onSimpan={onSimpanKertas}
			/>
		</div>

		<div class="py-4 last:pb-0">
			<SuratPklFieldGambar
				id="surat-logo-kiri"
				label="Logo kiri"
				keterangan="Tampil di sisi kiri kop surat."
				nilai={pengaturan.logoKiri}
				onSimpan={(gambar) => onSimpanGambar('logoKiri', gambar)}
			/>
		</div>

		<div class="py-4 last:pb-0">
			<SuratPklFieldGambar
				id="surat-logo-kanan"
				label="Logo kanan"
				keterangan="Tampil di sisi kanan kop surat."
				nilai={pengaturan.logoKanan}
				onSimpan={(gambar) => onSimpanGambar('logoKanan', gambar)}
			/>
		</div>

		<div class="py-4 last:pb-0">
			<SuratPklFieldTeks
				id="surat-nama-penandatangan"
				label="Nama penandatangan"
				keterangan="Tampil di bawah ruang tanda tangan."
				nilai={pengaturan.namaPenandatangan}
				validasi={(nilai) => validasiWajib('Nama penandatangan', nilai)}
				autocomplete="name"
				onSimpan={(nilai) => onSimpanTeks('namaPenandatangan', nilai)}
			/>
		</div>

		<div class="py-4 last:pb-0">
			<SuratPklFieldTeks
				id="surat-jabatan-penandatangan"
				label="Jabatan penandatangan"
				keterangan="Tampil di atas ruang tanda tangan."
				nilai={pengaturan.jabatanPenandatangan}
				validasi={validasiJabatan}
				onSimpan={(nilai) => onSimpanTeks('jabatanPenandatangan', nilai)}
			/>
		</div>

		<div class="py-4 last:pb-0">
			<SuratPklFieldTeks
				id="surat-nip-penandatangan"
				label="NIP penandatangan"
				keterangan="Tampil di bawah nama penandatangan."
				nilai={pengaturan.nipPenandatangan}
				validasi={validasiNip}
				onSimpan={(nilai) => onSimpanTeks('nipPenandatangan', nilai)}
			/>
		</div>

		<div class="py-4 last:pb-0">
			<SuratPklFieldGambar
				id="surat-ttd"
				label="TTD digital"
				keterangan="Tampil di ruang tanda tangan pada surat."
				nilai={pengaturan.ttd}
				campurLatar
				onSimpan={(gambar) => onSimpanGambar('ttd', gambar)}
			/>
		</div>
	</div>
</div>
