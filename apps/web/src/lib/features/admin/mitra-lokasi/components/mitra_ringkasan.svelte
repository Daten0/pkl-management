<script lang="ts">
	import type { MitraRingkasan } from '../types.ts';

	let { ringkasan }: { ringkasan: MitraRingkasan } = $props();
</script>

<section aria-label="Ringkasan data mitra" class="min-w-0 print:hidden">
	<dl class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
		<div
			class="flex min-w-0 items-center justify-between gap-4 rounded-xl border border-[#e6d9cc] bg-white p-4 shadow-sm sm:p-5"
		>
			<div class="min-w-0">
				<dt class="text-sm font-medium leading-snug text-[#8c6b54]">Jumlah Mitra</dt>
				<dd class="mt-1 text-3xl font-bold tabular-nums text-orange-500">
					{ringkasan.totalMitra}
				</dd>
				<dd class="mt-1 text-xs text-[#6f4e37]/70">Total mitra terdaftar</dd>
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
						d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6M9 9h.01M9 13h.01M15 9h.01M15 13h.01"
					/>
				</svg>
			</div>
		</div>

		<div
			class="flex min-w-0 items-center justify-between gap-4 rounded-xl border border-[#e6d9cc] bg-white p-4 shadow-sm sm:p-5"
		>
			<div class="min-w-0">
				<dt class="text-sm font-medium leading-snug text-[#8c6b54]">Kontrak Mitra Aktif</dt>
				<dd class="mt-1 text-3xl font-bold tabular-nums text-emerald-600">
					{ringkasan.kontrakAktif}
				</dd>
				<dd class="mt-1 text-xs text-[#6f4e37]/70">Kontrak sedang berjalan</dd>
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
				<dt class="text-sm font-medium leading-snug text-[#8c6b54]">Kontrak Mitra Non-Aktif</dt>
				<dd class="mt-1 text-3xl font-bold tabular-nums text-slate-600">
					{ringkasan.kontrakNonAktif}
				</dd>
				<dd class="mt-1 text-xs text-[#6f4e37]/70">Kontrak tidak aktif saat ini</dd>
			</div>
			<div
				aria-hidden="true"
				class="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600"
			>
				<svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M12 8v4l3 2m6-2a9 9 0 11-18 0 9 9 0 0118 0z"
					/>
				</svg>
			</div>
		</div>
	</dl>
</section>
