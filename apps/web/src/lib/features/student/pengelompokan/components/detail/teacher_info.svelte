<script lang="ts">
	import type { GuruPembimbing } from '../../types.ts';

	let { teacher }: { teacher: GuruPembimbing | null } = $props();
</script>

<div class="flex min-w-0 flex-col gap-5 rounded-lg border border-[#e6d9cc] bg-slate-50 p-4 sm:p-5">
	<h2 class="flex items-center gap-2 text-lg font-semibold text-[#6f4e37]">
		<svg class="h-5 w-5 shrink-0 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
			<path
				stroke-linecap="round"
				stroke-linejoin="round"
				stroke-width="2"
				d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2"
			/>
		</svg>
		Informasi Guru Pembimbing
	</h2>

	{#if teacher}
		<div class="flex min-w-0 flex-col gap-1.5">
			<span class="text-sm font-medium text-[#6f4e37]/80">Nama Lengkap</span>
			<div class="w-full break-words rounded-lg border border-[#e6d9cc] bg-white px-4 py-2.5 text-sm font-medium text-[#6f4e37]">
				{teacher.nama}
			</div>
		</div>

		<div class="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2">
			<div class="flex min-w-0 flex-col gap-1.5">
				<span class="text-sm font-medium text-[#6f4e37]/80">NIP</span>
				<div class="w-full break-words rounded-lg border border-[#e6d9cc] bg-white px-4 py-2.5 text-sm text-[#6f4e37]">
					{teacher.nip}
				</div>
			</div>
			<div class="flex min-w-0 flex-col gap-1.5">
				<span class="text-sm font-medium text-[#6f4e37]/80">No. Telepon</span>
				<div class="w-full break-words rounded-lg border border-[#e6d9cc] bg-white px-4 py-2.5 text-sm text-[#6f4e37]">
					{teacher.phone}
				</div>
			</div>
		</div>
	{:else}
		<div
			role="status"
			class="rounded-lg border-2 border-dashed border-[#e6d9cc] bg-white/50 px-4 py-8 text-center text-sm italic text-[#6f4e37]/60"
		>
			Guru pembimbing belum ditetapkan oleh Admin.
		</div>
	{/if}
</div>
