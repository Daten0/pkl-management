<script lang="ts">
	import { MAX_PAGE_BUTTONS } from '../constants.ts';
	import type { Guru } from '../types.ts';
	import AkunGuruActionMenu from './akun_guru_action_menu.svelte';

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
		rows: Guru[];
		allRows: Guru[];
		hasAnyData: boolean;
		totalItems: number;
		halamanAktif: number;
		totalPages: number;
		awalBaris: number;
		akhirBaris: number;
		onPageChange: (page: number) => void;
		onDetail: (guru: Guru) => void;
		onDelete: (guru: Guru) => void;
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
			(guru) => openMenuKey === `card:${guru.id}` || openMenuKey === `table:${guru.id}`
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

	function handleDetail(guru: Guru) {
		openMenuKey = null;
		onDetail(guru);
	}

	function handleDelete(guru: Guru) {
		openMenuKey = null;
		onDelete(guru);
	}
</script>

{#snippet programBadge(program: string)}
	<span
		class="inline-flex w-fit max-w-full items-center rounded-full bg-[#f4ebe1] px-2.5 py-1 text-xs font-medium break-words text-[#6f4e37]"
	>
		{program}
	</span>
{/snippet}

{#snippet programBadges(programs: readonly string[])}
	<div class="flex flex-wrap gap-1.5">
		{#each programs as program (program)}
			{@render programBadge(program)}
		{/each}
	</div>
{/snippet}

{#if rows.length === 0}
	<div
		class="rounded-lg border border-[#e6d9cc] bg-slate-50/50 px-4 py-8 text-center text-sm text-[#6f4e37]/70 print:hidden"
	>
		{#if hasAnyData}
			<p>Tidak ada guru yang cocok dengan pencarian atau filter.</p>
			<button
				type="button"
				onclick={onResetFilter}
				class="mt-3 inline-flex min-h-11 w-full items-center justify-center rounded-lg border border-[#e6d9cc] bg-white px-4 text-sm font-medium text-[#6f4e37] transition-colors hover:bg-[#f4ebe1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 sm:w-auto"
			>
				Reset Filter
			</button>
		{:else}
			<p>Belum ada data guru.</p>
		{/if}
	</div>
{:else}
	<div class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:hidden print:hidden">
		{#each rows as guru (guru.id)}
			{@const menuKey = `card:${guru.id}`}
			<article
				aria-labelledby={`akun-guru-card-${guru.id}`}
				class="flex min-w-0 flex-col rounded-lg border border-[#e6d9cc] bg-white p-4 shadow-sm"
			>
				<h3
					id={`akun-guru-card-${guru.id}`}
					class="min-w-0 break-words text-base font-semibold text-[#6f4e37]"
				>
					{guru.nama}
				</h3>

				<dl class="mt-4 grid grid-cols-1 gap-3 border-t border-[#e6d9cc] pt-3">
					<div class="min-w-0">
						<dt class="text-xs text-[#6f4e37]/70">NIP</dt>
						<dd class="mt-0.5 font-mono text-sm text-[#6f4e37]">{guru.nip}</dd>
					</div>
					<div class="min-w-0">
						<dt class="text-xs text-[#6f4e37]/70">Program Keahlian</dt>
						<dd class="mt-1.5">{@render programBadges(guru.programKeahlian)}</dd>
					</div>
				</dl>

				<div class="mt-auto flex justify-end pt-4">
					<AkunGuruActionMenu
						{guru}
						open={openMenuKey === menuKey}
						onOpen={() => handleOpenMenu(menuKey)}
						onClose={() => handleCloseMenu(menuKey)}
						onDetail={() => handleDetail(guru)}
						onDelete={() => handleDelete(guru)}
					/>
				</div>
			</article>
		{/each}
	</div>

	<div class="hidden overflow-x-auto rounded-lg border border-[#e6d9cc] lg:block print:hidden">
		<table class="w-full min-w-[720px] text-left text-sm text-[#6f4e37]">
			<caption class="sr-only">Daftar akun guru</caption>
			<thead class="bg-[#f4ebe1] text-[#6f4e37]">
				<tr>
					<th scope="col" class="whitespace-nowrap px-4 py-3 font-semibold">Nama</th>
					<th scope="col" class="whitespace-nowrap px-4 py-3 font-semibold">NIP</th>
					<th scope="col" class="whitespace-nowrap px-4 py-3 font-semibold">Program Keahlian</th>
					<th scope="col" class="whitespace-nowrap px-4 py-3 text-center font-semibold">Aksi</th>
				</tr>
			</thead>
			<tbody class="divide-y divide-[#e6d9cc] bg-white">
				{#each rows as guru (guru.id)}
					{@const menuKey = `table:${guru.id}`}
					<tr class="transition-colors hover:bg-orange-50/50">
						<td class="min-w-[200px] px-4 py-3 font-medium text-[#6f4e37]">{guru.nama}</td>
						<td class="whitespace-nowrap px-4 py-3 font-mono text-sm text-[#6f4e37]/80">
							{guru.nip}
						</td>
						<td class="min-w-[220px] px-4 py-3">{@render programBadges(guru.programKeahlian)}</td>
						<td class="px-4 py-3 text-center">
							<AkunGuruActionMenu
								{guru}
								open={openMenuKey === menuKey}
								onOpen={() => handleOpenMenu(menuKey)}
								onClose={() => handleCloseMenu(menuKey)}
								onDetail={() => handleDetail(guru)}
								onDelete={() => handleDelete(guru)}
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
			Menampilkan {awalBaris + 1}–{akhirBaris} dari {totalItems} guru · Halaman {halamanAktif} dari
			{totalPages}
		</p>

		{#if totalPages > 1}
			<nav
				class="flex flex-wrap items-center justify-center gap-1.5 sm:justify-end"
				aria-label="Navigasi halaman data guru"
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
		<caption class="sr-only">Daftar akun guru</caption>
		<thead class="bg-[#f4ebe1] text-[#6f4e37]">
			<tr>
				<th scope="col" class="px-4 py-3 font-semibold">Nama</th>
				<th scope="col" class="px-4 py-3 font-semibold">NIP</th>
				<th scope="col" class="px-4 py-3 font-semibold">Program Keahlian</th>
			</tr>
		</thead>
		<tbody class="divide-y divide-[#e6d9cc]">
			{#each allRows as guru (guru.id)}
				<tr>
					<td class="px-4 py-3 font-medium text-[#6f4e37]">{guru.nama}</td>
					<td class="whitespace-nowrap px-4 py-3 font-mono text-xs">{guru.nip}</td>
					<td class="px-4 py-3">{guru.programKeahlian.join(', ')}</td>
				</tr>
			{/each}
		</tbody>
	</table>
</div>
