<script lang="ts">
	import { SEMUA_STATUS, STATUS_ADMIN } from '../constants.ts';
	import type { FilterStatus } from '../types.ts';

	let {
		query,
		statusFilter,
		onQueryChange,
		onStatusFilterChange
	}: {
		query: string;
		statusFilter: FilterStatus;
		onQueryChange: (value: string) => void;
		onStatusFilterChange: (value: FilterStatus) => void;
	} = $props();

	function handleSearchInput(event: Event) {
		onQueryChange((event.currentTarget as HTMLInputElement).value);
	}

	function handleStatusChange(event: Event) {
		onStatusFilterChange((event.currentTarget as HTMLSelectElement).value as FilterStatus);
	}
</script>

<div class="grid grid-cols-1 gap-3 print:hidden sm:grid-cols-[minmax(0,1fr)_14rem]">
	<div class="relative w-full min-w-0">
		<label class="sr-only" for="akun-admin-search">Cari nama admin</label>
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
			id="akun-admin-search"
			type="search"
			value={query}
			oninput={handleSearchInput}
			placeholder="Cari nama admin..."
			autocomplete="off"
			class="h-11 w-full rounded-lg border border-[#e6d9cc] bg-white py-2 pl-10 pr-3 text-base text-[#6f4e37] placeholder:text-[#6f4e37]/50 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/30 sm:text-sm"
		/>
	</div>

	<div class="w-full min-w-0">
		<label class="sr-only" for="akun-admin-status-filter">Filter status admin</label>
		<select
			id="akun-admin-status-filter"
			value={statusFilter}
			onchange={handleStatusChange}
			class="h-11 w-full rounded-lg border border-[#e6d9cc] bg-white px-3 text-base text-[#6f4e37] focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/30 sm:text-sm"
		>
			<option value={SEMUA_STATUS}>Semua Status</option>
			{#each STATUS_ADMIN as status (status)}
				<option value={status}>{status}</option>
			{/each}
		</select>
	</div>
</div>
