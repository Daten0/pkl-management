<script lang="ts">
	import { MAX_PAGE_BUTTONS } from '../constants.ts';
	import type {
		GrupPkl,
		OpsiGuruGrup,
		OpsiMitraGrup,
		OpsiSiswaGrup,
		StatusGrup
	} from '../types.ts';
	import {
		cariAnggotaGrup,
		cariGuruPembimbing,
		cariMitraGrup
	} from '../utils/grup_pkl.ts';
	import GrupPklActionMenu from './grup_pkl_action_menu.svelte';

	let {
		rows,
		allRows,
		mitraList,
		siswaList,
		guruList,
		hasAnyData,
		totalItems,
		halamanAktif,
		totalPages,
		awalBaris,
		akhirBaris,
		onPageChange,
		onDetail,
		onPilihGuru,
		onVerifikasi,
		onDelete,
		onResetFilter
	}: {
		rows: GrupPkl[];
		allRows: GrupPkl[];
		mitraList: readonly OpsiMitraGrup[];
		siswaList: readonly OpsiSiswaGrup[];
		guruList: readonly OpsiGuruGrup[];
		hasAnyData: boolean;
		totalItems: number;
		halamanAktif: number;
		totalPages: number;
		awalBaris: number;
		akhirBaris: number;
		onPageChange: (page: number) => void;
		onDetail: (grup: GrupPkl) => void;
		onPilihGuru: (grup: GrupPkl) => void;
		onVerifikasi: (grup: GrupPkl) => void;
		onDelete: (grup: GrupPkl) => void;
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
			(grup) => openMenuKey === `card:${grup.id}` || openMenuKey === `table:${grup.id}`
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

	function handleDetail(grup: GrupPkl) {
		openMenuKey = null;
		onDetail(grup);
	}

	function handlePilihGuru(grup: GrupPkl) {
		openMenuKey = null;
		onPilihGuru(grup);
	}

	function handleVerifikasi(grup: GrupPkl) {
		openMenuKey = null;
		onVerifikasi(grup);
	}

	function handleDelete(grup: GrupPkl) {
		openMenuKey = null;
		onDelete(grup);
	}
</script>

{#snippet statusBadge(status: StatusGrup)}
	<span
		class="inline-flex w-fit max-w-full items-center whitespace-nowrap rounded-full border px-2.5 py-1 text-xs font-medium {status ===
		'Sudah Diverifikasi'
			? 'border-green-200 bg-green-50 text-green-700'
			: 'border-red-200 bg-red-50 text-red-700'}"
	>
		{status}
	</span>
{/snippet}

{#snippet guruBadge(grup: GrupPkl)}
	{@const guru = cariGuruPembimbing(grup, guruList)}
	{#if guru}
		<span class="inline-block break-words text-sm text-[#6f4e37]">{guru.nama}</span>
	{:else}
		<span
			class="inline-flex w-fit max-w-full items-center rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-700"
		>
			Belum ditetapkan
		</span>
	{/if}
{/snippet}

{#if rows.length === 0}
	<div
		class="rounded-lg border border-[#e6d9cc] bg-slate-50/50 px-4 py-8 text-center text-sm text-[#6f4e37]/70 print:hidden"
	>
		{#if hasAnyData}
			<p>Tidak ada grup PKL yang cocok dengan pencarian atau filter.</p>
			<button
				type="button"
				onclick={onResetFilter}
				class="mt-3 inline-flex min-h-11 w-full items-center justify-center rounded-lg border border-[#e6d9cc] bg-white px-4 text-sm font-medium text-[#6f4e37] transition-colors hover:bg-[#f4ebe1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 sm:w-auto"
			>
				Reset Filter
			</button>
		{:else}
			<p>Belum ada data grup PKL.</p>
		{/if}
	</div>
{:else}
	<div class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:hidden print:hidden">
		{#each rows as grup (grup.id)}
			{@const menuKey = `card:${grup.id}`}
			{@const mitra = cariMitraGrup(grup, mitraList)}
			{@const anggota = cariAnggotaGrup(grup, siswaList)}
			<article
				aria-labelledby={`grup-pkl-card-${grup.id}`}
				class="flex min-w-0 flex-col rounded-lg border border-[#e6d9cc] bg-white p-4 shadow-sm"
			>
				<div class="flex min-w-0 flex-col gap-2">
					<h3
						id={`grup-pkl-card-${grup.id}`}
						class="min-w-0 break-words text-base font-semibold text-[#6f4e37]"
					>
						{mitra?.nama ?? 'Belum ditetapkan'}
					</h3>
					{@render statusBadge(grup.status)}
				</div>

				<dl class="mt-4 grid grid-cols-1 gap-3 border-t border-[#e6d9cc] pt-3">
					<div class="min-w-0">
						<dt class="text-xs text-[#6f4e37]/70">ID Kelompok</dt>
						<dd class="mt-0.5 break-all font-mono text-xs text-[#6f4e37]/80">{grup.id}</dd>
					</div>
					<div class="min-w-0">
						<dt class="text-xs text-[#6f4e37]/70">Program Keahlian</dt>
						<dd class="mt-0.5 break-words text-sm text-[#6f4e37]">{grup.programKeahlian}</dd>
					</div>
					<div class="min-w-0">
						<dt class="text-xs text-[#6f4e37]/70">Guru Pembimbing</dt>
						<dd class="mt-0.5">{@render guruBadge(grup)}</dd>
					</div>
					<div class="min-w-0">
						<dt class="text-xs text-[#6f4e37]/70">Anggota</dt>
						<dd class="mt-0.5 break-words text-sm text-[#6f4e37]">
							{anggota.length > 0 ? anggota.map((siswa) => siswa.nama).join(', ') : 'Belum ada anggota'}
						</dd>
					</div>
				</dl>

				<div class="mt-auto flex justify-end pt-4">
					<GrupPklActionMenu
						{grup}
						open={openMenuKey === menuKey}
						onOpen={() => handleOpenMenu(menuKey)}
						onClose={() => handleCloseMenu(menuKey)}
						onDetail={() => handleDetail(grup)}
						onPilihGuru={() => handlePilihGuru(grup)}
						onVerifikasi={() => handleVerifikasi(grup)}
						onDelete={() => handleDelete(grup)}
					/>
				</div>
			</article>
		{/each}
	</div>

	<div class="hidden overflow-x-auto rounded-lg border border-[#e6d9cc] lg:block print:hidden">
		<table class="w-full min-w-[1120px] text-left text-sm text-[#6f4e37]">
			<caption class="sr-only">Daftar grup PKL</caption>
			<thead class="bg-[#f4ebe1] text-[#6f4e37]">
				<tr>
					<th scope="col" class="whitespace-nowrap px-4 py-3 font-semibold">ID Kelompok</th>
					<th scope="col" class="whitespace-nowrap px-4 py-3 font-semibold">Nama Lokasi PKL</th>
					<th scope="col" class="whitespace-nowrap px-4 py-3 font-semibold">Program Keahlian</th>
					<th scope="col" class="whitespace-nowrap px-4 py-3 font-semibold">Guru Pembimbing</th>
					<th scope="col" class="whitespace-nowrap px-4 py-3 font-semibold">Status</th>
					<th scope="col" class="whitespace-nowrap px-4 py-3 text-center font-semibold">Aksi</th>
				</tr>
			</thead>
			<tbody class="divide-y divide-[#e6d9cc] bg-white">
				{#each rows as grup (grup.id)}
					{@const menuKey = `table:${grup.id}`}
					{@const mitra = cariMitraGrup(grup, mitraList)}
					<tr class="transition-colors hover:bg-orange-50/50">
						<td class="w-[240px] max-w-[240px] px-4 py-3 align-top font-mono text-xs break-all text-[#6f4e37]/80">
							{grup.id}
						</td>
						<td class="min-w-[200px] px-4 py-3 font-medium text-[#6f4e37]">
							{mitra?.nama ?? 'Belum ditetapkan'}
						</td>
						<td class="min-w-[180px] px-4 py-3">{grup.programKeahlian}</td>
						<td class="min-w-[190px] px-4 py-3">{@render guruBadge(grup)}</td>
						<td class="min-w-[150px] px-4 py-3">{@render statusBadge(grup.status)}</td>
						<td class="px-4 py-3 text-center">
							<GrupPklActionMenu
								{grup}
								open={openMenuKey === menuKey}
								onOpen={() => handleOpenMenu(menuKey)}
								onClose={() => handleCloseMenu(menuKey)}
								onDetail={() => handleDetail(grup)}
								onPilihGuru={() => handlePilihGuru(grup)}
								onVerifikasi={() => handleVerifikasi(grup)}
								onDelete={() => handleDelete(grup)}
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
			Menampilkan {awalBaris + 1}–{akhirBaris} dari {totalItems} grup · Halaman {halamanAktif} dari
			{totalPages}
		</p>

		{#if totalPages > 1}
			<nav
				class="flex flex-wrap items-center justify-center gap-1.5 sm:justify-end"
				aria-label="Navigasi halaman data grup PKL"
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
		<caption class="sr-only">Daftar grup PKL</caption>
		<thead class="bg-[#f4ebe1] text-[#6f4e37]">
			<tr>
				<th scope="col" class="px-4 py-3 font-semibold">ID Kelompok</th>
				<th scope="col" class="px-4 py-3 font-semibold">Nama Lokasi PKL</th>
				<th scope="col" class="px-4 py-3 font-semibold">Program Keahlian</th>
				<th scope="col" class="px-4 py-3 font-semibold">Guru Pembimbing</th>
				<th scope="col" class="px-4 py-3 font-semibold">Status</th>
			</tr>
		</thead>
		<tbody class="divide-y divide-[#e6d9cc]">
			{#each allRows as grup (grup.id)}
				<tr>
					<td class="px-4 py-3 font-mono text-xs break-all">{grup.id}</td>
					<td class="px-4 py-3 font-medium text-[#6f4e37]">
						{cariMitraGrup(grup, mitraList)?.nama ?? 'Belum ditetapkan'}
					</td>
					<td class="px-4 py-3">{grup.programKeahlian}</td>
					<td class="px-4 py-3">{cariGuruPembimbing(grup, guruList)?.nama ?? 'Belum ditetapkan'}</td>
					<td class="px-4 py-3">{grup.status}</td>
				</tr>
			{/each}
		</tbody>
	</table>
</div>
