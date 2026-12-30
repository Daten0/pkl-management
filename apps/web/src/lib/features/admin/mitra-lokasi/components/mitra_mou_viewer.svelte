<script lang="ts">
	import type { MitraLokasi, StatusKontrak } from '../types.ts';
	import MitraMoUDocument from './mitra_mou_document.svelte';

	let {
		mitra,
		status,
		onKembali
	}: {
		mitra: MitraLokasi | null;
		status: StatusKontrak | null;
		onKembali: () => void;
	} = $props();

	const bisaDicetak = $derived(mitra !== null && status === 'Aktif');

	function handlePrint() {
		if (!bisaDicetak) return;
		window.print();
	}
</script>

{#if bisaDicetak && mitra}
	<div class="mx-auto w-full max-w-7xl space-y-6 print:max-w-none print:space-y-0">
		<header class="rounded-xl border border-[#e6d9cc] bg-white p-4 shadow-sm sm:p-6 print:hidden">
			<div class="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
				<div class="min-w-0">
					<h1 class="text-xl font-bold text-[#6f4e37] sm:text-2xl">
						Pratinjau Surat Kerja Sama MoU
					</h1>
					<p class="mt-1 break-words text-sm text-[#8c6b54]">
						Pratinjau surat kerja sama antara sekolah dan {mitra.nama}.
					</p>
					<p class="mt-1 text-xs text-[#8c6b54]">
						Gunakan tombol cetak untuk mencetak atau memilih Simpan sebagai PDF pada dialog browser.
					</p>
				</div>

				<div class="flex flex-col gap-2 sm:flex-row lg:shrink-0">
					<button
						type="button"
						onclick={onKembali}
						class="inline-flex min-h-11 items-center justify-center rounded-lg border border-[#e6d9cc] bg-white px-4 text-sm font-medium text-[#6f4e37] transition-colors hover:bg-[#f4ebe1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/40"
					>
						Kembali ke Data Mitra
					</button>
					<button
						type="button"
						onclick={handlePrint}
						class="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-orange-500 px-4 text-sm font-medium text-white transition-colors hover:bg-orange-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/40"
					>
						<svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"
							/>
						</svg>
						Cetak / Simpan PDF
					</button>
				</div>
			</div>
		</header>

		<div class="overflow-x-auto pb-2 print:overflow-visible print:pb-0">
			<MitraMoUDocument {mitra} />
		</div>
	</div>
{:else}
	<div class="mx-auto w-full max-w-3xl space-y-4">
		<button
			type="button"
			onclick={onKembali}
			class="inline-flex min-h-11 items-center justify-center rounded-lg border border-[#e6d9cc] bg-white px-4 text-sm font-medium text-[#6f4e37] transition-colors hover:bg-[#f4ebe1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/40"
		>
			Kembali ke Data Mitra
		</button>

		<div role="alert" class="rounded-xl border border-[#e6d9cc] bg-white p-4 text-sm text-[#6f4e37] shadow-sm sm:p-6">
			<p class="font-semibold">Surat kerja sama MoU tidak tersedia.</p>
			<p class="mt-1 text-[#8c6b54]">
				{#if mitra}
					Kontrak mitra <span class="font-medium">{mitra.nama}</span> sedang berstatus
					<strong>Non-Aktif</strong>. Perpanjang kontrak terlebih dahulu untuk membuka kembali
					pratinjau dan opsi cetak.
				{:else}
					Data mitra tidak ditemukan.
				{/if}
			</p>
		</div>
	</div>
{/if}
