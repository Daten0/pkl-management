<script lang="ts">
	import { SEKOLAH_MOU } from '../constants.ts';
	import type { MitraLokasi } from '../types.ts';
	import {
		buatNomorMoU,
		formatPeriodeKontrak,
		formatTanggalIndonesia
	} from '../utils/kontrak.ts';

	let { mitra }: { mitra: MitraLokasi } = $props();

	const nomorMoU = $derived(buatNomorMoU(mitra));
	const periodeKontrak = $derived(formatPeriodeKontrak(mitra.kontrak));
	const tanggalSurat = $derived(formatTanggalIndonesia(mitra.kontrak.mulai));
	const judulId = $derived(`mou-judul-${mitra.id}`);
</script>

<article
	class="mx-auto w-full max-w-[210mm] rounded-xl border border-[#e6d9cc] bg-white p-5 text-[#6f4e37] shadow-sm sm:p-8 lg:p-12 print:max-w-none print:rounded-none print:border-0 print:p-0 print:shadow-none"
	aria-labelledby={judulId}
>
	<header class="border-b-2 border-[#6f4e37] pb-4 text-center">
		<p class="text-xs font-semibold uppercase tracking-[0.2em] text-[#8c6b54]">
			{SEKOLAH_MOU.penyelenggara}
		</p>
		<h2 class="mt-1 text-lg font-bold uppercase tracking-wide text-[#6f4e37] sm:text-xl">
			{SEKOLAH_MOU.nama}
		</h2>
		<p class="mt-1 text-xs text-[#8c6b54]">{SEKOLAH_MOU.alamat}</p>
	</header>

	<section class="mt-6 text-center break-inside-avoid">
		<p class="text-xs font-semibold uppercase tracking-[0.18em] text-[#8c6b54]">
			Memorandum of Understanding (MoU)
		</p>
		<h1 id={judulId} class="mt-1 text-base font-bold uppercase tracking-wide text-[#6f4e37] sm:text-lg">
			Kerja Sama Praktik Kerja Lapangan
		</h1>
		<p class="mt-2 break-all font-mono text-xs text-[#8c6b54]">Nomor: {nomorMoU}</p>
	</section>

	<section class="mt-6 space-y-3 text-sm leading-relaxed text-[#6f4e37]">
		<p>
			Pada hari ini telah disepakati kerja sama antara <strong>{SEKOLAH_MOU.nama}</strong> dengan
			<strong>{mitra.nama}</strong> untuk penyelenggaraan Praktik Kerja Lapangan (PKL) siswa.
			Kedua pihak sepakat untuk saling mendukung pelaksanaan PKL dengan ketentuan sebagai berikut.
		</p>
	</section>

	<section class="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2" aria-label="Para pihak">
		<div class="rounded-lg border border-[#e6d9cc] bg-[#f4ebe1]/40 p-4 break-inside-avoid">
			<p class="text-xs font-semibold uppercase tracking-wide text-orange-600">Pihak Pertama</p>
			<p class="mt-2 font-semibold text-[#6f4e37]">{SEKOLAH_MOU.nama}</p>
			<p class="mt-1 break-words text-xs leading-relaxed text-[#6f4e37]/80">
				{SEKOLAH_MOU.alamat}
			</p>
			<p class="mt-2 text-xs text-[#6f4e37]/80">Dalam hal ini sebagai penyelenggara pendidikan.</p>
		</div>

		<div class="rounded-lg border border-[#e6d9cc] bg-[#f4ebe1]/40 p-4 break-inside-avoid">
			<p class="text-xs font-semibold uppercase tracking-wide text-orange-600">Pihak Kedua</p>
			<p class="mt-2 break-words font-semibold text-[#6f4e37]">{mitra.nama}</p>
			<p class="mt-1 break-words text-xs leading-relaxed text-[#6f4e37]/80">{mitra.alamat}</p>
			<p class="mt-2 break-words text-xs text-[#6f4e37]/80">
				Program Keahlian: {mitra.programKeahlian}
			</p>
		</div>
	</section>

	<section class="mt-6 space-y-3 text-sm leading-relaxed text-[#6f4e37]" aria-labelledby="mou-ketentuan">
		<h3 id="mou-ketentuan" class="text-sm font-bold uppercase tracking-wide text-orange-600">
			Ketentuan Kerja Sama
		</h3>
		<ol class="list-decimal space-y-2 pl-5">
			<li>
				<strong>Ruang lingkup.</strong> Pihak Pertama menempatkan siswa PKL program keahlian
				<strong>{mitra.programKeahlian}</strong> di lokasi Pihak Kedua untuk memperoleh pengalaman kerja
				nyata.
			</li>
			<li>
				<strong>Jangka waktu.</strong> Kerja sama ini berlaku sejak
				<strong>{formatTanggalIndonesia(mitra.kontrak.mulai)}</strong> sampai dengan
				<strong>{formatTanggalIndonesia(mitra.kontrak.berakhir)}</strong>.
			</li>
			<li>
				<strong>Kewajiban Pihak Pertama.</strong> Menyiapkan peserta, memberikan pembekalan,
				serta melakukan pembinaan dan pemantauan selama kegiatan PKL.
			</li>
			<li>
				<strong>Kewajiban Pihak Kedua.</strong> Memberikan bimbingan, penempatan kerja yang
				sesuai, serta penilaian terhadap peserta selama kegiatan PKL berlangsung.
			</li>
			<li>
				<strong>Perubahan dan perpanjangan.</strong> Perubahan atau perpanjangan jangka waktu
				kerja sama dilakukan secara tertulis dan disepakati oleh kedua pihak.
			</li>
		</ol>
	</section>

	<section
		class="mt-6 rounded-lg border border-orange-200 bg-orange-50/70 p-4 break-inside-avoid"
		aria-label="Jangka waktu kontrak"
	>
		<p class="text-xs font-semibold uppercase tracking-wide text-[#8c6b54]">
			Jangka Waktu Kontrak MoU
		</p>
		<p class="mt-1 text-sm font-semibold text-[#6f4e37] sm:text-base">{periodeKontrak}</p>
	</section>

	<section
		class="mt-8 grid grid-cols-1 gap-8 border-t border-[#e6d9cc] pt-6 text-center text-sm text-[#6f4e37] sm:grid-cols-2"
		aria-label="Tanda tangan"
	>
		<div class="break-inside-avoid">
			<p>Pihak Pertama,</p>
			<p class="mt-0.5 font-semibold">{SEKOLAH_MOU.nama}</p>
			<div class="h-16" aria-hidden="true"></div>
			<p class="font-semibold">Kepala Sekolah</p>
		</div>

		<div class="break-inside-avoid">
			<p>Makassar, {tanggalSurat}</p>
			<p class="mt-0.5 font-semibold">Pihak Kedua,</p>
			<div class="h-16" aria-hidden="true"></div>
			<p class="break-words font-semibold">Pimpinan {mitra.nama}</p>
		</div>
	</section>
</article>

<style>
	@media print {
		@page {
			size: A4 portrait;
			margin: 15mm;
		}

		:global(body) {
			background: white;
			-webkit-print-color-adjust: exact;
			print-color-adjust: exact;
		}
	}
</style>
