<script lang="ts">
	import type { OpsiGuruGrup } from '../../types.ts';

	let {
		teacher,
		bisaDiedit,
		onEdit
	}: {
		teacher: OpsiGuruGrup | null;
		bisaDiedit: boolean;
		onEdit: () => void;
	} = $props();
</script>

<div class="flex min-w-0 flex-col gap-5 rounded-lg border border-[#e6d9cc] bg-slate-50 p-4 sm:p-5">
	<div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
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

		{#if bisaDiedit}
			<button
				type="button"
				onclick={onEdit}
				class="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-orange-300 bg-orange-50 px-4 text-sm font-semibold text-orange-700 shadow-sm transition-colors hover:bg-orange-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 sm:w-auto"
			>
				<svg class="h-4 w-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
					/>
				</svg>
				{teacher ? 'Ubah Guru Pembimbing' : 'Pilih Guru Pembimbing'}
			</button>
		{/if}
	</div>

	{#if teacher}
		<div class="flex min-w-0 flex-col gap-1.5">
			<span class="text-sm font-medium text-[#6f4e37]/80">Nama Lengkap</span>
			<div class="w-full break-words rounded-lg border border-[#e6d9cc] bg-white px-4 py-2.5 text-sm font-medium text-[#6f4e37]">
				{teacher.nama}
			</div>
		</div>

		<div class="flex min-w-0 flex-col gap-1.5">
			<span class="text-sm font-medium text-[#6f4e37]/80">NIP</span>
			<div class="w-full break-words rounded-lg border border-[#e6d9cc] bg-white px-4 py-2.5 text-sm text-[#6f4e37]">
				{teacher.nip}
			</div>
		</div>
	{:else}
		<div
			role="status"
			class="rounded-lg border-2 border-dashed border-[#e6d9cc] bg-white/50 px-4 py-8 text-center text-sm italic text-[#6f4e37]/60"
		>
			Guru pembimbing belum ditetapkan.
		</div>
	{/if}
</div>
