<script lang="ts">
	import { PROGRAM_KEAHLIAN, SEMUA_PROGRAM } from '../constants.ts';
	import type { FilterProgram } from '../types.ts';

	let {
		query,
		programFilter,
		onQueryChange,
		onProgramFilterChange,
		onTambah
	}: {
		query: string;
		programFilter: FilterProgram;
		onQueryChange: (value: string) => void;
		onProgramFilterChange: (value: FilterProgram) => void;
		onTambah: () => void;
	} = $props();

	function handleSearchInput(event: Event) {
		onQueryChange((event.currentTarget as HTMLInputElement).value);
	}

	function handleProgramChange(event: Event) {
		onProgramFilterChange((event.currentTarget as HTMLSelectElement).value as FilterProgram);
	}
</script>

<div class="flex flex-col gap-3 print:hidden lg:flex-row lg:items-center">
	<div class="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-[minmax(0,1fr)_14rem] lg:flex lg:flex-1 lg:items-center">
		<div class="relative w-full min-w-0 lg:max-w-md lg:flex-1">
			<label class="sr-only" for="mitra-search">Cari nama lokasi mitra</label>
			<svg
				class="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-[#6f4e37]/50"
				fill="none"
				stroke="currentColor"
				viewBox="0 0 24 24"
				aria-hidden="true"
			>
				<path
					stroke-linecap="round"
					stroke-linejoin="round"
					stroke-width="2"
					d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
				/>
			</svg>
			<input
				id="mitra-search"
				type="search"
				value={query}
				oninput={handleSearchInput}
				placeholder="Cari nama lokasi..."
				autocomplete="off"
				class="h-11 w-full rounded-lg border border-[#e6d9cc] bg-white py-2 pl-10 pr-3 text-base text-[#6f4e37] placeholder:text-[#6f4e37]/50 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/30 sm:text-sm"
			/>
		</div>

		<div class="w-full min-w-0 lg:w-56 lg:shrink-0">
			<label class="sr-only" for="mitra-program-filter">Filter program keahlian</label>
			<select
				id="mitra-program-filter"
				value={programFilter}
				onchange={handleProgramChange}
				class="h-11 w-full rounded-lg border border-[#e6d9cc] bg-white px-3 text-base text-[#6f4e37] focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/30 sm:text-sm"
			>
				<option value={SEMUA_PROGRAM}>Semua Program</option>
				{#each PROGRAM_KEAHLIAN as program (program)}
					<option value={program}>{program}</option>
				{/each}
			</select>
		</div>
	</div>

	<button
		type="button"
		onclick={onTambah}
		class="inline-flex h-11 w-full shrink-0 items-center justify-center gap-2 rounded-lg bg-orange-500 px-4 text-sm font-semibold text-white transition-colors hover:bg-orange-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 sm:w-auto sm:self-end lg:self-auto"
	>
		<svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
			<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
		</svg>
		Tambah Mitra
	</button>
</div>
