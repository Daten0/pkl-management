<script lang="ts">
	import { PROGRAM_KEAHLIAN, SEMUA_PROGRAM } from '../constants.ts';
	import type { FilterProgram } from '../types.ts';

	let {
		query,
		programFilter,
		onQueryChange,
		onProgramFilterChange
	}: {
		query: string;
		programFilter: FilterProgram;
		onQueryChange: (value: string) => void;
		onProgramFilterChange: (value: FilterProgram) => void;
	} = $props();

	function handleSearchInput(event: Event) {
		onQueryChange((event.currentTarget as HTMLInputElement).value);
	}

	function handleProgramChange(event: Event) {
		onProgramFilterChange((event.currentTarget as HTMLSelectElement).value as FilterProgram);
	}
</script>

<div class="grid grid-cols-1 gap-3 print:hidden sm:grid-cols-[minmax(0,1fr)_14rem]">
	<div class="relative w-full min-w-0">
		<label class="sr-only" for="akun-siswa-search">Cari nama siswa</label>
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
			id="akun-siswa-search"
			type="search"
			value={query}
			oninput={handleSearchInput}
			placeholder="Cari nama siswa..."
			autocomplete="off"
			class="h-11 w-full rounded-lg border border-[#e6d9cc] bg-white py-2 pl-10 pr-3 text-base text-[#6f4e37] placeholder:text-[#6f4e37]/50 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/30 sm:text-sm"
		/>
	</div>

	<div class="w-full min-w-0">
		<label class="sr-only" for="akun-siswa-program-filter">Filter program keahlian</label>
		<select
			id="akun-siswa-program-filter"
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
