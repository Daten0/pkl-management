<script lang="ts">
	import { bacaGambar, UKURAN_MAKS_GAMBAR } from '../utils/gambar.ts';
	import type { GambarDigital } from '../types.ts';

	let {
		id,
		label,
		gambar,
		campurLatar = false,
		onUbah
	}: {
		id: string;
		label: string;
		gambar: GambarDigital | null;
		campurLatar?: boolean;
		onUbah: (gambar: GambarDigital | null) => void;
	} = $props();

	let galat = $state('');
	let memproses = $state(false);

	const idGalat = $derived(`${id}-galat`);
	const batasUkuranMb = UKURAN_MAKS_GAMBAR / (1024 * 1024);

	async function pilihBerkas(event: Event) {
		const input = event.currentTarget as HTMLInputElement;
		const berkas = input.files?.[0];
		if (!berkas) return;

		galat = '';
		memproses = true;

		try {
			onUbah(await bacaGambar(berkas));
		} catch (error) {
			galat = error instanceof Error ? error.message : 'Berkas gambar tidak dapat dibaca.';
		} finally {
			memproses = false;
			input.value = '';
		}
	}

	function hapusGambar() {
		galat = '';
		onUbah(null);
	}
</script>

<div class="rounded-lg border border-[#e6d9cc] bg-[#f4ebe1]/30 p-3">
	<label for={id} class="sr-only">{label}</label>

	{#if gambar}
		<div class="flex items-center gap-3">
			<div
				class="flex h-16 w-24 shrink-0 items-center justify-center overflow-hidden rounded-md border border-[#e6d9cc] bg-white p-1"
			>
				<img
					src={gambar.dataUrl}
					alt={`Pratinjau ${label.toLowerCase()}`}
					class="max-h-full max-w-full object-contain {campurLatar ? 'mix-blend-multiply' : ''}"
				/>
			</div>
			<div class="min-w-0 flex-1">
				<p class="truncate text-xs font-medium text-[#6f4e37]" title={gambar.namaFile}>
					{gambar.namaFile}
				</p>
				<button
					type="button"
					onclick={hapusGambar}
					class="mt-1 inline-flex min-h-11 items-center rounded-lg px-2 text-xs font-semibold text-red-600 transition-colors hover:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/40"
				>
					Hapus gambar
				</button>
			</div>
		</div>
	{/if}

	<input
		id={id}
		data-fokus-awal
		type="file"
		accept="image/jpeg,image/png"
		onchange={pilihBerkas}
		disabled={memproses}
		aria-describedby={galat ? idGalat : undefined}
		class="block min-h-11 w-full min-w-0 cursor-pointer rounded-lg border border-[#e6d9cc] bg-white text-sm text-[#6f4e37] file:mr-3 file:min-h-11 file:cursor-pointer file:border-0 file:border-r file:border-solid file:border-[#e6d9cc] file:bg-orange-500 file:px-4 file:text-sm file:font-semibold file:text-white hover:file:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-500/40 disabled:cursor-wait disabled:opacity-60 {gambar
			? 'mt-3'
			: ''}"
	/>
	<p class="mt-1 text-xs text-[#8c6b54]">JPG atau PNG, maksimal {batasUkuranMb} MB.</p>

	{#if galat}
		<p id={idGalat} role="alert" class="mt-1 text-xs font-medium text-red-600">{galat}</p>
	{/if}
</div>
