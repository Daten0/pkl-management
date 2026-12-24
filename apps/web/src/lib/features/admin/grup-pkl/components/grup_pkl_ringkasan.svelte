<script lang="ts">
	import type { GrupPklRingkasan } from '../types.ts';

	let { ringkasan }: { ringkasan: GrupPklRingkasan } = $props();
</script>

<section aria-label="Ringkasan Grup PKL" class="min-w-0 print:hidden">
	<dl class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
		<div
			class="flex min-w-0 items-center justify-between gap-4 rounded-xl border border-[#e6d9cc] bg-white p-4 shadow-sm sm:p-5"
		>
			<div class="min-w-0">
				<dt class="text-sm font-medium leading-snug text-[#8c6b54]">Total Grup PKL Mengajukan</dt>
				<dd class="mt-1 text-3xl font-bold tabular-nums text-orange-500">
					{ringkasan.totalGrup}
				</dd>
				<dd class="mt-1 text-xs text-[#6f4e37]/70">Seluruh grup PKL yang mengajukan</dd>
			</div>
			<div
				aria-hidden="true"
				class="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-orange-100 text-orange-500"
			>
				<svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
					/>
				</svg>
			</div>
		</div>

		<div
			class="flex min-w-0 items-center justify-between gap-4 rounded-xl border border-[#e6d9cc] bg-white p-4 shadow-sm sm:p-5"
		>
			<div class="min-w-0">
				<dt class="text-sm font-medium leading-snug text-[#8c6b54]">Sudah Diverifikasi</dt>
				<dd class="mt-1 text-3xl font-bold tabular-nums text-emerald-600">
					{ringkasan.sudahDiverifikasi}
				</dd>
				<dd class="mt-1 text-xs text-[#6f4e37]/70">Grup PKL telah diverifikasi</dd>
			</div>
			<div
				aria-hidden="true"
				class="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600"
			>
				<svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
					/>
				</svg>
			</div>
		</div>

		<div
			class="flex min-w-0 items-center justify-between gap-4 rounded-xl border border-[#e6d9cc] bg-white p-4 shadow-sm sm:p-5"
		>
			<div class="min-w-0">
				<dt class="text-sm font-medium leading-snug text-[#8c6b54]">Belum Diverifikasi</dt>
				<dd class="mt-1 text-3xl font-bold tabular-nums text-red-600">
					{ringkasan.belumDiverifikasi}
				</dd>
				<dd class="mt-1 text-xs text-[#6f4e37]/70">Grup PKL menunggu verifikasi</dd>
			</div>
			<div
				aria-hidden="true"
				class="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-600"
			>
				<svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
					/>
				</svg>
			</div>
		</div>
	</dl>
</section>
