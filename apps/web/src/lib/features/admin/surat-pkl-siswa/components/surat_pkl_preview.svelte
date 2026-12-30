<script lang="ts">
	import { IDENTITAS_SURAT, KOP_SURAT } from '../constants.ts';
	import type { GambarDigital, PengaturanSurat } from '../types.ts';
	import { cariUkuranKertas } from '../utils/kertas.ts';
	import {
		formatNomorSurat,
		formatTahunPelajaran,
		formatTanggalSurat
	} from '../utils/nomor.ts';

	let {
		pengaturan,
		tanggalSurat
	}: {
		pengaturan: PengaturanSurat;
		tanggalSurat: Date | null;
	} = $props();

	const nomorSurat = $derived(formatNomorSurat(pengaturan, tanggalSurat));
	const tanggalSuratTeks = $derived(formatTanggalSurat(tanggalSurat));
	const tahunPelajaran = $derived(formatTahunPelajaran(pengaturan.tahunPelajaran));
	const namaPenandatangan = $derived(pengaturan.namaPenandatangan.trim() || '...');
	const jabatanPenandatangan = $derived(pengaturan.jabatanPenandatangan.trim() || '...');
	const nipPenandatangan = $derived(pengaturan.nipPenandatangan.trim() || '...');
	const ukuranKertas = $derived(cariUkuranKertas(pengaturan.ukuranKertas));
	const aturanHalamanCetak = $derived(
		`<style>@page { size: ${ukuranKertas.lebarMm}mm ${ukuranKertas.tinggiMm}mm; margin: 0; }</style>`
	);
</script>

<svelte:head>
	{@html aturanHalamanCetak}
</svelte:head>

{#snippet logoKop(gambar: GambarDigital | null, posisi: 'kiri' | 'kanan')}
	{#if gambar}
		<img
			src={gambar.dataUrl}
			alt={`Logo ${posisi} kop surat`}
			class="mx-auto h-14 w-full object-contain sm:h-20 lg:h-24"
		/>
	{:else}
		<div
			class="flex h-14 w-full items-center justify-center rounded border border-dashed border-gray-300 px-0.5 text-center text-xs leading-tight text-gray-400 sm:h-20 lg:h-24"
		>
			Logo {posisi}
		</div>
	{/if}
{/snippet}

<article
	class="lembar-surat mx-auto w-full rounded-xl border border-[#e6d9cc] bg-white px-4 py-6 font-serif text-xs leading-relaxed text-black shadow-sm sm:px-8 sm:py-8 sm:text-[13px] lg:px-10 lg:py-10"
	style={`--lebar-kertas: ${ukuranKertas.lebarMm}mm; --tinggi-kertas: ${ukuranKertas.tinggiMm}mm;`}
	aria-label="Pratinjau Surat Pengantar PKL"
>
	<header>
		<div
			class="grid grid-cols-[2.75rem_minmax(0,1fr)_2.75rem] items-center gap-2 sm:grid-cols-[4.5rem_minmax(0,1fr)_4.5rem] sm:gap-4"
		>
			{@render logoKop(pengaturan.logoKiri, 'kiri')}

			<div class="min-w-0 text-center">
				<p class="text-xs font-bold uppercase leading-tight lg:text-sm">
					{KOP_SURAT.pemerintah}
				</p>
				<p class="text-xs font-semibold uppercase leading-tight lg:text-sm">
					{KOP_SURAT.dinas}
				</p>
				<p class="mt-0.5 text-sm font-bold uppercase leading-tight sm:text-lg lg:text-xl">
					{KOP_SURAT.sekolah}
				</p>
				<p class="mt-1 break-words text-xs leading-snug">{KOP_SURAT.alamat}</p>
				<p class="break-words text-xs leading-snug">
					{KOP_SURAT.website} · {KOP_SURAT.email}
				</p>
			</div>

			{@render logoKop(pengaturan.logoKanan, 'kanan')}
		</div>

		<div class="mt-3 border-t-[3px] border-black pt-[2px]" aria-hidden="true">
			<div class="border-t border-black"></div>
		</div>
	</header>

	<div class="mt-3 flex justify-end">
		<p>{IDENTITAS_SURAT.kota}, {tanggalSuratTeks}</p>
	</div>

	<div class="mt-1 grid grid-cols-[auto_0.75rem_minmax(0,1fr)] gap-y-0.5">
		<span>Nomor</span>
		<span>:</span>
		<span class="break-words">{nomorSurat}</span>
		<span>Lamp</span>
		<span>:</span>
		<span>-</span>
		<span>Perihal</span>
		<span>:</span>
		<span>Permohonan Tempat Pelaksanaan PKL</span>
	</div>

	<div class="mt-4 space-y-0.5">
		<p>Kepada</p>
		<p>Yth. PIMPINAN ...</p>
		<p class="pl-7">Up. ...</p>
		<p>Di-</p>
		<p class="pl-7">Makassar</p>
	</div>

	<p class="mt-4">Dengan Hormat</p>

	<div class="mt-2 space-y-2 text-justify">
		<p>
			Dalam rangka merealisasikan Permen Dikbud No. 60 Tahun 2014 Lampiran I a, IIIB, i-I, tentang
			Praktik Kerja Lapangan (PKL), Permen Dikbud No. 53 Tahun 2015 tentang Penilaian Hasil Belajar,
			dan Program Competency Based Training (CBT) dan Competency Based Assessment (CBA) bagi peserta
			didik kelas ... SMK Negeri 6 Makassar Tahun Pelajaran {tahunPelajaran} bagi peserta didik
			Kompetensi Keahlian ... SMK Negeri 6 Makassar.
		</p>
		<p>
			Dengan ini kami mohon kesediaan Bapak/Ibu dapat menerima peserta didik kami untuk melaksanakan
			Praktik Kerja Lapangan / On The Job Training
			pelaksanaannya terhitung dari tanggal ... sampai dengan ...
		</p>
		<p>
			Adapun jumlah peserta didik yang akan melaksanakan PKL untuk Jurusan ... sebanyak ... orang.
		</p>
	</div>

	<div class="mt-3 overflow-x-auto print:overflow-visible">
		<table class="w-full table-fixed border-collapse text-left">
			<thead>
				<tr>
					<th class="w-12 border border-black px-2 py-1 text-center font-normal">NO</th>
					<th class="border border-black px-2 py-1 font-normal">NAMA SISWA</th>
					<th class="w-1/3 border border-black px-2 py-1 font-normal">JURUSAN</th>
				</tr>
			</thead>
			<tbody>
				<tr class="break-inside-avoid">
					<td class="border border-black px-2 py-1 text-center">...</td>
					<td class="border border-black px-2 py-1">...</td>
					<td class="border border-black px-2 py-1">...</td>
				</tr>
			</tbody>
		</table>
	</div>

	<p class="mt-4 text-justify">
		Demikianlah permohonan kami, semoga kiranya dikonfirmasi demi kelancaran pelaksanaan kegiatan ini.
		Atas bantuan dan kerjasamanya kami ucapkan banyak terima kasih.
	</p>

	<div class="mt-6 break-inside-avoid">
		<div class="ml-auto w-full max-w-sm text-right">
			<p class="break-words">{jabatanPenandatangan}</p>

			<div class="ml-auto flex h-20 w-44 items-center justify-end">
				{#if pengaturan.ttd}
					<img
						src={pengaturan.ttd.dataUrl}
						alt={`Tanda tangan ${namaPenandatangan}`}
						class="max-h-full max-w-full object-contain mix-blend-multiply"
					/>
				{/if}
			</div>

			<p class="break-words font-semibold uppercase">{namaPenandatangan}</p>
			<!-- <p>Pangkat : {IDENTITAS_SURAT.pangkatPenandatangan}</p> -->
			<p class="break-words">NIP. {nipPenandatangan}</p>
		</div>
	</div>
</article>

<style>
	.lembar-surat {
		max-width: var(--lebar-kertas);
		min-height: var(--tinggi-kertas);
	}

	@media print {
		.lembar-surat {
			width: auto;
			max-width: none;
			min-height: 0;
			border: 0;
			border-radius: 0;
			padding: 12mm 15mm;
			box-shadow: none;
			-webkit-print-color-adjust: exact;
			print-color-adjust: exact;
		}

		:global(body) {
			background: white !important;
			-webkit-print-color-adjust: exact;
			print-color-adjust: exact;
		}
	}
</style>
