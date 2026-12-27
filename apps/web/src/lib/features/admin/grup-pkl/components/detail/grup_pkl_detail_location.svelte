<script lang="ts">
	let {
		mitra,
		period,
		bisaDiedit,
		onEdit
	}: {
		mitra: { nama: string; alamat: string } | null;
		period: string;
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
					d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
				/>
			</svg>
			Informasi Lokasi PKL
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
				{mitra ? 'Ubah Lokasi' : 'Pilih Lokasi'}
			</button>
		{/if}
	</div>

	<div class="flex min-w-0 flex-col gap-1.5">
		<span class="text-sm font-medium text-[#6f4e37]/80">Nama Lokasi / Instansi</span>
		<div class="w-full break-words rounded-lg border border-[#e6d9cc] bg-white px-4 py-2.5 text-sm font-medium text-[#6f4e37]">
			{mitra?.nama ?? 'Belum ditetapkan'}
		</div>
	</div>

	<div class="flex min-w-0 flex-col gap-1.5">
		<span class="text-sm font-medium text-[#6f4e37]/80">Alamat</span>
		<div class="w-full break-words rounded-lg border border-[#e6d9cc] bg-white px-4 py-2.5 text-sm leading-relaxed text-[#6f4e37]">
			{mitra?.alamat ?? 'Belum ditetapkan'}
		</div>
	</div>

	<div class="flex min-w-0 flex-col gap-1.5">
		<span class="text-sm font-medium text-[#6f4e37]/80">Waktu / Periode Pelaksanaan</span>
		<div class="w-full break-words rounded-lg border border-[#e6d9cc] bg-white px-4 py-2.5 text-sm text-[#6f4e37]">
			{period}
		</div>
	</div>
</div>
