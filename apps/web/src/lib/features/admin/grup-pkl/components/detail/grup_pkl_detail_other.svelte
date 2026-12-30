<script lang="ts">
	import type { StatusGrup } from '../../types.ts';

	let { status }: { status: StatusGrup } = $props();
</script>

<div class="flex min-w-0 flex-col gap-5 rounded-lg border border-[#e6d9cc] bg-slate-50 p-4 sm:p-5">
	<h2 class="flex items-center gap-2 text-lg font-semibold text-[#6f4e37]">
		<svg class="h-5 w-5 shrink-0 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
			<path
				stroke-linecap="round"
				stroke-linejoin="round"
				stroke-width="2"
				d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
			/>
		</svg>
		Informasi Lain
	</h2>

	<div class="flex min-w-0 flex-col gap-2">
		<span class="text-sm font-medium text-[#6f4e37]/80">Status Verifikasi</span>
		<div class="flex w-full flex-wrap items-center justify-between gap-2 rounded-lg border border-[#e6d9cc] bg-white px-4 py-3">
			<span class="text-sm text-[#6f4e37]/70">Status saat ini:</span>
			<span
				class="inline-flex w-fit max-w-full items-center whitespace-nowrap rounded-md border px-3 py-1 text-xs font-semibold {status ===
				'Sudah Diverifikasi'
					? 'border-green-200 bg-green-50 text-green-700'
					: 'border-red-200 bg-red-50 text-red-700'}"
			>
				{status}
			</span>
		</div>
	</div>
</div>
