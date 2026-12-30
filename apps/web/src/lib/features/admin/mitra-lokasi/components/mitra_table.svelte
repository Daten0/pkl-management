<script lang="ts">
	import { MAX_PAGE_BUTTONS, TAMPILKAN_SURAT_MOU } from '../constants.ts';
	import type { MitraLokasi, StatusKontrak } from '../types.ts';
	import { formatPeriodeKontrakPendek, statusKontrak } from '../utils/kontrak.ts';
	import { formatKoordinat, formatRadius } from '../utils/mitra.ts';
	import MitraActionMenu from './mitra_action_menu.svelte';

	let {
		rows,
		allRows,
		hasAnyData,
		totalItems,
		halamanAktif,
		totalPages,
		awalBaris,
		akhirBaris,
		hariIni,
		onPageChange,
		onEdit,
		onPerpanjang,
		onDelete,
		onLihatMoU,
		onResetFilter
	}: {
		rows: MitraLokasi[];
		allRows: MitraLokasi[];
		hasAnyData: boolean;
		totalItems: number;
		halamanAktif: number;
		totalPages: number;
		awalBaris: number;
		akhirBaris: number;
		hariIni: string;
		onPageChange: (page: number) => void;
		onEdit: (mitra: MitraLokasi) => void;
		onPerpanjang: (mitra: MitraLokasi) => void;
		onDelete: (mitra: MitraLokasi) => void;
		onLihatMoU: (mitra: MitraLokasi) => void;
		onResetFilter: () => void;
	} = $props();

	let openMenuKey = $state<string | null>(null);

	let nomorHalaman = $derived.by(() => {
		const jumlahTombol = Math.min(MAX_PAGE_BUTTONS, totalPages);
		let mulai = Math.max(1, halamanAktif - Math.floor(jumlahTombol / 2));
		mulai = Math.min(mulai, totalPages - jumlahTombol + 1);

		return Array.from({ length: jumlahTombol }, (_, index) => mulai + index);
	});

	$effect(() => {
		if (!openMenuKey) return;

		const exists = rows.some(
			(mitra) => openMenuKey === `card:${mitra.id}` || openMenuKey === `table:${mitra.id}`
		);
		if (!exists) openMenuKey = null;
	});

	function handleOpenMenu(key: string) {
		openMenuKey = key;
	}

	function handleCloseMenu(key: string) {
		if (openMenuKey === key) openMenuKey = null;
	}

	function handlePageChange(page: number) {
		openMenuKey = null;
		onPageChange(page);
	}

	function handleEdit(mitra: MitraLokasi) {
		openMenuKey = null;
		onEdit(mitra);
	}

	function handlePerpanjang(mitra: MitraLokasi) {
		openMenuKey = null;
		onPerpanjang(mitra);
	}

	function handleDelete(mitra: MitraLokasi) {
		openMenuKey = null;
		onDelete(mitra);
	}
</script>

{#snippet badgeStatus(status: StatusKontrak)}
	<span
		class="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold {status ===
		'Aktif'
			? 'border-emerald-200 bg-emerald-50 text-emerald-700'
			: 'border-slate-200 bg-slate-100 text-slate-600'}"
	>
		<span
			class="h-1.5 w-1.5 rounded-full {status === 'Aktif' ? 'bg-emerald-500' : 'bg-slate-400'}"
			aria-hidden="true"
		></span>
		{status}
	</span>
{/snippet}

{#snippet kontrakMoU(mitra: MitraLokasi, status: StatusKontrak)}
	<div class="flex min-w-0 flex-col items-start gap-1.5">
		{@render badgeStatus(status)}
		<p class="text-xs text-[#6f4e37]/70">{formatPeriodeKontrakPendek(mitra.kontrak)}</p>
		{#if TAMPILKAN_SURAT_MOU && status === 'Aktif'}
			<button
				type="button"
				onclick={() => onLihatMoU(mitra)}
				aria-label={`Lihat surat kerja sama MoU untuk ${mitra.nama}`}
				class="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg border border-orange-200 bg-orange-50 px-3 text-xs font-semibold text-[#6f4e37] transition-colors hover:bg-orange-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2"
			>
				<svg class="h-4 w-4 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2zM9 13h6m-6 4h6m-6-8h2"
					/>
				</svg>
				Lihat MoU
			</button>
		{/if}
	</div>
{/snippet}

{#if rows.length === 0}
	<div
		class="rounded-lg border border-[#e6d9cc] bg-slate-50/50 px-4 py-8 text-center text-sm text-[#6f4e37]/70 print:hidden"
	>
		{#if hasAnyData}
			<p>Tidak ada mitra yang cocok dengan pencarian atau filter.</p>
			<button
				type="button"
				onclick={onResetFilter}
				class="mt-3 inline-flex min-h-11 w-full items-center justify-center rounded-lg border border-[#e6d9cc] bg-white px-4 text-sm font-medium text-[#6f4e37] transition-colors hover:bg-[#f4ebe1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 sm:w-auto"
			>
				Reset Filter
			</button>
		{:else}
			<p>Belum ada data mitra lokasi.</p>
		{/if}
	</div>
{:else}
	<div class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:hidden print:hidden">
		{#each rows as mitra (mitra.id)}
			{@const menuKey = `card:${mitra.id}`}
			{@const status = statusKontrak(mitra.kontrak, hariIni)}
			<article
				aria-labelledby={`mitra-card-${mitra.id}`}
				class="flex min-w-0 flex-col rounded-lg border border-[#e6d9cc] bg-white p-4 shadow-sm"
			>
				<div class="flex min-w-0 flex-col gap-2">
					<h3
						id={`mitra-card-${mitra.id}`}
						class="min-w-0 break-words text-base font-semibold text-[#6f4e37]"
					>
						{mitra.nama}
					</h3>
					<span
						class="inline-flex w-fit max-w-full rounded-full bg-[#f4ebe1] px-2.5 py-1 text-xs font-medium break-words text-[#6f4e37]"
					>
						{mitra.programKeahlian}
					</span>
				</div>

				<p class="mt-2 break-words text-sm text-[#6f4e37]/80">{mitra.alamat}</p>

				<dl class="mt-4 grid grid-cols-1 gap-3 border-t border-[#e6d9cc] pt-3">
					<div class="min-w-0">
						<dt class="text-xs text-[#6f4e37]/70">Koordinat Lokasi</dt>
						<dd class="mt-0.5 font-mono text-xs text-[#6f4e37]">
							{formatKoordinat(mitra.koordinat)}
						</dd>
					</div>
					<div class="min-w-0">
						<dt class="text-xs text-[#6f4e37]/70">Jarak Radius</dt>
						<dd class="mt-0.5 text-sm text-[#6f4e37]">{formatRadius(mitra.radiusMinMeter, mitra.radiusMaxMeter)}</dd>
					</div>
					<div class="min-w-0">
						<dt class="text-xs text-[#6f4e37]/70">Kontrak MoU</dt>
						<dd class="mt-1">{@render kontrakMoU(mitra, status)}</dd>
					</div>
				</dl>

				<div class="mt-auto flex justify-end pt-4">
					<MitraActionMenu
						{mitra}
						open={openMenuKey === menuKey}
						onOpen={() => handleOpenMenu(menuKey)}
						onClose={() => handleCloseMenu(menuKey)}
						onEdit={() => handleEdit(mitra)}
						onPerpanjang={() => handlePerpanjang(mitra)}
						onDelete={() => handleDelete(mitra)}
					/>
				</div>
			</article>
		{/each}
	</div>

	<div class="hidden overflow-x-auto rounded-lg border border-[#e6d9cc] lg:block print:hidden">
		<table class="w-full min-w-[1080px] text-left text-sm text-[#6f4e37]">
			<caption class="sr-only">Daftar mitra lokasi PKL</caption>
			<thead class="bg-[#f4ebe1] text-[#6f4e37]">
				<tr>
					<th scope="col" class="whitespace-nowrap px-4 py-3 font-semibold">Nama Lokasi</th>
					<th scope="col" class="whitespace-nowrap px-4 py-3 font-semibold">Alamat</th>
					<th scope="col" class="whitespace-nowrap px-4 py-3 font-semibold">Program Keahlian</th>
					<th scope="col" class="whitespace-nowrap px-4 py-3 font-semibold">Koordinat Lokasi</th>
					<th scope="col" class="whitespace-nowrap px-4 py-3 font-semibold">Jarak Radius</th>
					<th scope="col" class="whitespace-nowrap px-4 py-3 font-semibold">Kontrak MoU</th>
					<th scope="col" class="whitespace-nowrap px-4 py-3 text-center font-semibold">Aksi</th>
				</tr>
			</thead>
			<tbody class="divide-y divide-[#e6d9cc] bg-white">
				{#each rows as mitra (mitra.id)}
					{@const menuKey = `table:${mitra.id}`}
					{@const status = statusKontrak(mitra.kontrak, hariIni)}
					<tr class="transition-colors hover:bg-orange-50/50">
						<td class="min-w-[150px] px-4 py-3 font-medium text-[#6f4e37]">{mitra.nama}</td>
						<td class="min-w-[180px] px-4 py-3 text-[#6f4e37]/80">{mitra.alamat}</td>
						<td class="min-w-[150px] px-4 py-3">{mitra.programKeahlian}</td>
						<td class="whitespace-nowrap px-4 py-3 font-mono text-xs">
							{formatKoordinat(mitra.koordinat)}
						</td>
						<td class="whitespace-nowrap px-4 py-3">{formatRadius(mitra.radiusMinMeter, mitra.radiusMaxMeter)}</td>
						<td class="min-w-[180px] px-4 py-3">
							{@render kontrakMoU(mitra, status)}
						</td>
						<td class="whitespace-nowrap px-4 py-3 text-center">
							<MitraActionMenu
								{mitra}
								open={openMenuKey === menuKey}
								onOpen={() => handleOpenMenu(menuKey)}
								onClose={() => handleCloseMenu(menuKey)}
								onEdit={() => handleEdit(mitra)}
								onPerpanjang={() => handlePerpanjang(mitra)}
								onDelete={() => handleDelete(mitra)}
							/>
						</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</div>
{/if}

{#if totalItems > 0}
	<div
		class="mt-4 flex flex-col gap-3 print:hidden sm:flex-row sm:flex-wrap sm:items-center sm:justify-between"
	>
		<p class="text-sm text-[#6f4e37]/70">
			Menampilkan {awalBaris + 1}–{akhirBaris} dari {totalItems} mitra · Halaman {halamanAktif} dari
			{totalPages}
		</p>

		{#if totalPages > 1}
			<nav
				class="flex flex-wrap items-center justify-center gap-1.5 sm:justify-end"
				aria-label="Navigasi halaman data mitra"
			>
				<button
					type="button"
					onclick={() => handlePageChange(1)}
					disabled={halamanAktif === 1}
					aria-label="Ke halaman pertama"
					class="inline-flex h-11 min-w-11 items-center justify-center rounded-md border border-[#e6d9cc] bg-white px-2 text-sm font-medium text-[#6f4e37] transition-colors hover:bg-[#f4ebe1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40"
				>
					«
				</button>
				<button
					type="button"
					onclick={() => handlePageChange(halamanAktif - 1)}
					disabled={halamanAktif === 1}
					aria-label="Halaman sebelumnya"
					class="inline-flex h-11 min-w-11 items-center justify-center rounded-md border border-[#e6d9cc] bg-white px-2 text-sm font-medium text-[#6f4e37] transition-colors hover:bg-[#f4ebe1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40"
				>
					‹
				</button>

				{#each nomorHalaman as nomor (nomor)}
					<button
						type="button"
						onclick={() => handlePageChange(nomor)}
						aria-label={`Halaman ${nomor}`}
						aria-current={nomor === halamanAktif ? 'page' : undefined}
						class="inline-flex h-11 min-w-11 items-center justify-center rounded-md border px-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 {nomor ===
						halamanAktif
							? 'border-orange-500 bg-orange-500 text-white'
							: 'border-[#e6d9cc] bg-white text-[#6f4e37] hover:bg-[#f4ebe1]'}"
					>
						{nomor}
					</button>
				{/each}

				<button
					type="button"
					onclick={() => handlePageChange(halamanAktif + 1)}
					disabled={halamanAktif === totalPages}
					aria-label="Halaman berikutnya"
					class="inline-flex h-11 min-w-11 items-center justify-center rounded-md border border-[#e6d9cc] bg-white px-2 text-sm font-medium text-[#6f4e37] transition-colors hover:bg-[#f4ebe1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40"
				>
					›
				</button>
				<button
					type="button"
					onclick={() => handlePageChange(totalPages)}
					disabled={halamanAktif === totalPages}
					aria-label="Ke halaman terakhir"
					class="inline-flex h-11 min-w-11 items-center justify-center rounded-md border border-[#e6d9cc] bg-white px-2 text-sm font-medium text-[#6f4e37] transition-colors hover:bg-[#f4ebe1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40"
				>
					»
				</button>
			</nav>
		{/if}
	</div>
{/if}

<div class="hidden print:block">
	<table class="w-full text-left text-sm text-[#6f4e37]">
		<caption class="sr-only">Daftar mitra lokasi PKL</caption>
		<thead class="bg-[#f4ebe1] text-[#6f4e37]">
			<tr>
				<th scope="col" class="px-4 py-3 font-semibold">Nama Lokasi</th>
				<th scope="col" class="px-4 py-3 font-semibold">Alamat</th>
				<th scope="col" class="px-4 py-3 font-semibold">Program Keahlian</th>
				<th scope="col" class="px-4 py-3 font-semibold">Koordinat Lokasi</th>
				<th scope="col" class="px-4 py-3 font-semibold">Jarak Radius</th>
				<th scope="col" class="px-4 py-3 font-semibold">Kontrak MoU</th>
			</tr>
		</thead>
		<tbody class="divide-y divide-[#e6d9cc]">
			{#each allRows as mitra (mitra.id)}
				{@const status = statusKontrak(mitra.kontrak, hariIni)}
				<tr>
					<td class="px-4 py-3 font-medium text-[#6f4e37]">{mitra.nama}</td>
					<td class="px-4 py-3">{mitra.alamat}</td>
					<td class="px-4 py-3">{mitra.programKeahlian}</td>
					<td class="whitespace-nowrap px-4 py-3 font-mono text-xs">
						{formatKoordinat(mitra.koordinat)}
					</td>
					<td class="whitespace-nowrap px-4 py-3">{formatRadius(mitra.radiusMinMeter, mitra.radiusMaxMeter)}</td>
					<td class="whitespace-nowrap px-4 py-3">{status}</td>
				</tr>
			{/each}
		</tbody>
	</table>
</div>
