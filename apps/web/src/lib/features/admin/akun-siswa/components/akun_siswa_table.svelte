<script lang="ts">
	import { formatKelas } from '#lib/utils/kelas.ts';
	import { MAX_PAGE_BUTTONS } from '../constants.ts';
	import type { Siswa } from '../types.ts';
	import AkunSiswaActionMenu from './akun_siswa_action_menu.svelte';

	let {
		rows,
		allRows,
		hasAnyData,
		totalItems,
		halamanAktif,
		totalPages,
		awalBaris,
		akhirBaris,
		onPageChange,
		onDetail,
		onDelete,
		onResetFilter
	}: {
		rows: Siswa[];
		allRows: Siswa[];
		hasAnyData: boolean;
		totalItems: number;
		halamanAktif: number;
		totalPages: number;
		awalBaris: number;
		akhirBaris: number;
		onPageChange: (page: number) => void;
		onDetail: (siswa: Siswa) => void;
		onDelete: (siswa: Siswa) => void;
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
			(siswa) => openMenuKey === `card:${siswa.id}` || openMenuKey === `table:${siswa.id}`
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

	function handleDetail(siswa: Siswa) {
		openMenuKey = null;
		onDetail(siswa);
	}

	function handleDelete(siswa: Siswa) {
		openMenuKey = null;
		onDelete(siswa);
	}
</script>

{#snippet programBadge(program: string)}
	<span
		class="inline-flex w-fit max-w-full items-center rounded-full bg-[#f4ebe1] px-2.5 py-1 text-xs font-medium break-words text-[#6f4e37]"
	>
		{program}
	</span>
{/snippet}

{#if rows.length === 0}
	<div
		class="rounded-lg border border-[#e6d9cc] bg-slate-50/50 px-4 py-8 text-center text-sm text-[#6f4e37]/70 print:hidden"
	>
		{#if hasAnyData}
			<p>Tidak ada siswa yang cocok dengan pencarian atau filter.</p>
			<button
				type="button"
				onclick={onResetFilter}
				class="mt-3 inline-flex min-h-11 w-full items-center justify-center rounded-lg border border-[#e6d9cc] bg-white px-4 text-sm font-medium text-[#6f4e37] transition-colors hover:bg-[#f4ebe1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 sm:w-auto"
			>
				Reset Filter
			</button>
		{:else}
			<p>Belum ada data siswa.</p>
		{/if}
	</div>
{:else}
	<div class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:hidden print:hidden">
		{#each rows as siswa (siswa.id)}
			{@const menuKey = `card:${siswa.id}`}
			<article
				aria-labelledby={`akun-siswa-card-${siswa.id}`}
				class="flex min-w-0 flex-col rounded-lg border border-[#e6d9cc] bg-white p-4 shadow-sm"
			>
				<div class="flex min-w-0 flex-col gap-2">
					<h3
						id={`akun-siswa-card-${siswa.id}`}
						class="min-w-0 break-words text-base font-semibold text-[#6f4e37]"
					>
						{siswa.nama}
					</h3>
					{@render programBadge(siswa.programKeahlian)}
				</div>

				<dl class="mt-4 grid grid-cols-1 gap-3 border-t border-[#e6d9cc] pt-3">
					<div class="min-w-0">
						<dt class="text-xs text-[#6f4e37]/70">NIS</dt>
						<dd class="mt-0.5 font-mono text-sm text-[#6f4e37]">{siswa.nis}</dd>
					</div>
					<div class="min-w-0">
						<dt class="text-xs text-[#6f4e37]/70">Kelas</dt>
						<dd class="mt-0.5 text-sm text-[#6f4e37]">{formatKelas(siswa.kelas)}</dd>
					</div>
				</dl>

				<div class="mt-auto flex justify-end pt-4">
					<AkunSiswaActionMenu
						{siswa}
						open={openMenuKey === menuKey}
						onOpen={() => handleOpenMenu(menuKey)}
						onClose={() => handleCloseMenu(menuKey)}
						onDetail={() => handleDetail(siswa)}
						onDelete={() => handleDelete(siswa)}
					/>
				</div>
			</article>
		{/each}
	</div>

	<div class="hidden overflow-x-auto rounded-lg border border-[#e6d9cc] lg:block print:hidden">
		<table class="w-full min-w-[720px] text-left text-sm text-[#6f4e37]">
			<caption class="sr-only">Daftar akun siswa</caption>
			<thead class="bg-[#f4ebe1] text-[#6f4e37]">
				<tr>
					<th scope="col" class="whitespace-nowrap px-4 py-3 font-semibold">Nama</th>
					<th scope="col" class="whitespace-nowrap px-4 py-3 font-semibold">NIS</th>
					<th scope="col" class="whitespace-nowrap px-4 py-3 font-semibold">Program Keahlian</th>
					<th scope="col" class="whitespace-nowrap px-4 py-3 font-semibold">Kelas</th>
					<th scope="col" class="whitespace-nowrap px-4 py-3 text-center font-semibold">Aksi</th>
				</tr>
			</thead>
			<tbody class="divide-y divide-[#e6d9cc] bg-white">
				{#each rows as siswa (siswa.id)}
					{@const menuKey = `table:${siswa.id}`}
					<tr class="transition-colors hover:bg-orange-50/50">
						<td class="min-w-[200px] px-4 py-3 font-medium text-[#6f4e37]">{siswa.nama}</td>
						<td class="whitespace-nowrap px-4 py-3 font-mono text-sm text-[#6f4e37]/80">
							{siswa.nis}
						</td>
						<td class="min-w-[180px] px-4 py-3">{@render programBadge(siswa.programKeahlian)}</td>
						<td class="whitespace-nowrap px-4 py-3 text-[#6f4e37]">{formatKelas(siswa.kelas)}</td>
						<td class="px-4 py-3 text-center">
							<AkunSiswaActionMenu
								{siswa}
								open={openMenuKey === menuKey}
								onOpen={() => handleOpenMenu(menuKey)}
								onClose={() => handleCloseMenu(menuKey)}
								onDetail={() => handleDetail(siswa)}
								onDelete={() => handleDelete(siswa)}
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
			Menampilkan {awalBaris + 1}–{akhirBaris} dari {totalItems} siswa · Halaman {halamanAktif} dari
			{totalPages}
		</p>

		{#if totalPages > 1}
			<nav
				class="flex flex-wrap items-center justify-center gap-1.5 sm:justify-end"
				aria-label="Navigasi halaman data siswa"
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
		<caption class="sr-only">Daftar akun siswa</caption>
		<thead class="bg-[#f4ebe1] text-[#6f4e37]">
			<tr>
				<th scope="col" class="px-4 py-3 font-semibold">Nama</th>
				<th scope="col" class="px-4 py-3 font-semibold">NIS</th>
				<th scope="col" class="px-4 py-3 font-semibold">Program Keahlian</th>
				<th scope="col" class="px-4 py-3 font-semibold">Kelas</th>
			</tr>
		</thead>
		<tbody class="divide-y divide-[#e6d9cc]">
			{#each allRows as siswa (siswa.id)}
				<tr>
					<td class="px-4 py-3 font-medium text-[#6f4e37]">{siswa.nama}</td>
					<td class="whitespace-nowrap px-4 py-3 font-mono text-xs">{siswa.nis}</td>
					<td class="px-4 py-3">{siswa.programKeahlian}</td>
					<td class="whitespace-nowrap px-4 py-3">{formatKelas(siswa.kelas)}</td>
				</tr>
			{/each}
		</tbody>
	</table>
</div>
