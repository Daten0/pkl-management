<script lang="ts">
	import { SEMUA_STATUS, STATUS_PROGRAM } from '../constants.ts';
	import type { FilterStatus } from '../types.ts';

	let {
		statusFilter,
		onStatusFilterChange,
		onTambah
	}: {
		statusFilter: FilterStatus;
		onStatusFilterChange: (value: FilterStatus) => void;
		onTambah: () => void;
	} = $props();

	function handleStatusChange(event: Event) {
		onStatusFilterChange((event.currentTarget as HTMLSelectElement).value as FilterStatus);
	}
</script>

<div class="flex flex-col gap-3 print:hidden sm:flex-row sm:items-center sm:justify-between">
	<div class="w-full min-w-0 sm:w-56 sm:shrink-0">
		<label class="sr-only" for="program-status-filter">Filter status program keahlian</label>
		<select
			id="program-status-filter"
			value={statusFilter}
			onchange={handleStatusChange}
			class="h-11 w-full rounded-lg border border-[#e6d9cc] bg-white px-3 text-base text-[#6f4e37] focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/30 sm:text-sm"
		>
			<option value={SEMUA_STATUS}>Semua Status</option>
			{#each STATUS_PROGRAM as status (status)}
				<option value={status}>{status}</option>
			{/each}
		</select>
	</div>

	<button
		type="button"
		onclick={onTambah}
		class="inline-flex h-11 w-full shrink-0 items-center justify-center gap-2 rounded-lg bg-orange-500 px-4 text-sm font-semibold text-white transition-colors hover:bg-orange-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 sm:w-auto"
	>
		<svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
			<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
		</svg>
		Tambah Program Keahlian
	</button>
</div>
