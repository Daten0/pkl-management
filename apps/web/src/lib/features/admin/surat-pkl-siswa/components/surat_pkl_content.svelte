<script lang="ts">
	import { onMount } from 'svelte';
	import { buatPengaturanAwal } from '../constants.ts';
	import type {
		FieldGambarSurat,
		FieldTeksSurat,
		GambarDigital,
		IdUkuranKertas,
		PengaturanSurat,
		TahunPelajaran
	} from '../types.ts';
	import { formatUkuranKertas } from '../utils/kertas.ts';
	import SuratPklPreview from './surat_pkl_preview.svelte';
	import SuratPklSettings from './surat_pkl_settings.svelte';

	let pengaturan = $state<PengaturanSurat>(buatPengaturanAwal());
	let tanggalSurat = $state<Date | null>(null);

	onMount(() => {
		tanggalSurat = new Date();
	});

	const labelKertas = $derived(formatUkuranKertas(pengaturan.ukuranKertas));

	function simpanTeks(field: FieldTeksSurat, nilai: string) {
		pengaturan[field] = nilai;
	}

	function simpanNomorUrut(nilai: string) {
		pengaturan.nomorUrutSurat = nilai;
	}

	function simpanTahunPelajaran(nilai: TahunPelajaran) {
		pengaturan.tahunPelajaran = { ...nilai };
	}

	function simpanGambar(field: FieldGambarSurat, gambar: GambarDigital | null) {
		pengaturan[field] = gambar;
	}

	function simpanKertas(nilai: IdUkuranKertas) {
		pengaturan.ukuranKertas = nilai;
	}

	function cetakSurat() {
		window.print();
	}
</script>

<div class="mx-auto w-full max-w-7xl space-y-6 print:max-w-none print:space-y-0">
	<header class="border-b border-[#e6d9cc] pb-4 print:hidden">
		<h1 class="text-xl font-bold text-[#6f4e37] sm:text-2xl">Pengaturan Surat Pengantar PKL</h1>
		<p class="mt-1 max-w-3xl text-sm leading-relaxed text-[#8c6b54]">
			Atur nomor, logo, tahun pelajaran, ukuran kertas, dan penandatangan surat. Setiap perubahan
			diterapkan setelah Simpan dan hanya berlaku selama halaman ini terbuka.
		</p>
	</header>

	<div
		class="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_20rem] xl:grid-cols-[minmax(0,1fr)_24rem] print:block print:space-y-0"
	>
		<section aria-label="Pratinjau surat" class="min-w-0 space-y-3 print:space-y-0">
			<div
				class="rounded-xl border border-[#e6d9cc] bg-white p-4 shadow-sm sm:p-5 print:hidden"
			>
				<div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
					<div class="min-w-0">
						<p class="text-sm font-semibold text-[#6f4e37]">Pratinjau surat</p>
						<p class="mt-0.5 text-xs text-[#8c6b54]">Ukuran kertas: {labelKertas}</p>
					</div>

					<button
						type="button"
						onclick={cetakSurat}
						class="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-orange-500 px-4 text-sm font-semibold text-white transition-colors hover:bg-orange-600 focus-visible:ring-2 focus-visible:ring-orange-500/40 focus-visible:outline-none sm:w-auto"
					>
						<svg
							class="h-4 w-4"
							fill="none"
							stroke="currentColor"
							viewBox="0 0 24 24"
							aria-hidden="true"
						>
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"
							/>
						</svg>
						Preview &amp; Cetak PDF
					</button>
				</div>
			</div>

			<SuratPklPreview {pengaturan} {tanggalSurat} />
		</section>

		<SuratPklSettings
			{pengaturan}
			{tanggalSurat}
			onSimpanTeks={simpanTeks}
			onSimpanNomorUrut={simpanNomorUrut}
			onSimpanTahunPelajaran={simpanTahunPelajaran}
			onSimpanGambar={simpanGambar}
			onSimpanKertas={simpanKertas}
		/>
	</div>
</div>
