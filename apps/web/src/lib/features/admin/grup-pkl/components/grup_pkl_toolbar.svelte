<script lang="ts">
	import { PROGRAM_KEAHLIAN, SEMUA_PROGRAM, SEMUA_STATUS, STATUS_GRUP } from '../constants.ts';
	import type { FilterProgram, FilterStatus } from '../types.ts';

	let {
		query,
		programFilter,
		statusFilter,
		onQueryChange,
		onProgramFilterChange,
		onStatusFilterChange,
		onCreate
	}: {
		query: string;
		programFilter: FilterProgram;
		statusFilter: FilterStatus;
		onQueryChange: (value: string) => void;
		onProgramFilterChange: (value: FilterProgram) => void;
		onStatusFilterChange: (value: FilterStatus) => void;
		onCreate: () => void;
	} = $props();

	function handleSearchInput(event: Event) {
		onQueryChange((event.currentTarget as HTMLInputElement).value);
	}

	function handleProgramChange(event: Event) {
		onProgramFilterChange((event.currentTarget as HTMLSelectElement).value as FilterProgram);
	}

	function handleStatusChange(event: Event) {
		onStatusFilterChange((event.currentTarget as HTMLSelectElement).value as FilterStatus);
	}
</script>

<div
	class="grid grid-cols-1 gap-3 print:hidden sm:grid-cols-2 xl:grid-cols-[minmax(0,1fr)_14rem_12rem_auto] xl:items-center"
>
	<div class="relative w-full min-w-0 sm:col-span-2 xl:col-span-1">
		<label class="sr-only" for="grup-pkl-search">Cari UUID atau nama anggota</label>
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
			id="grup-pkl-search"
			type="search"
			value={query}
			oninput={handleSearchInput}
			placeholder="Cari UUID atau nama anggota..."
			autocomplete="off"
			class="h-11 w-full rounded-lg border border-[#e6d9cc] bg-white py-2 pl-10 pr-3 text-base text-[#6f4e37] placeholder:text-[#6f4e37]/50 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/30 sm:text-sm"
		/>
	</div>

	<div class="w-full min-w-0">
		<label class="sr-only" for="grup-pkl-program-filter">Filter program keahlian</label>
		<select
			id="grup-pkl-program-filter"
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

	<div class="w-full min-w-0">
		<label class="sr-only" for="grup-pkl-status-filter">Filter status grup PKL</label>
		<select
			id="grup-pkl-status-filter"
			value={statusFilter}
			onchange={handleStatusChange}
			class="h-11 w-full rounded-lg border border-[#e6d9cc] bg-white px-3 text-base text-[#6f4e37] focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/30 sm:text-sm"
		>
			<option value={SEMUA_STATUS}>Semua Status</option>
			{#each STATUS_GRUP as status (status)}
				<option value={status}>{status}</option>
			{/each}
		</select>
	</div>

	<button
		type="button"
		onclick={onCreate}
		class="inline-flex h-11 w-full shrink-0 items-center justify-center gap-2 rounded-lg bg-orange-500 px-4 text-sm font-semibold text-white transition-colors hover:bg-orange-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 sm:col-span-2 xl:col-span-1 xl:w-auto"
	>
		<svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
			<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
		</svg>
		Buat Grup PKL
	</button>
</div>
