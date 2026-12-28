<script lang="ts">
	import type { TahunPelajaran } from '../types.ts';
	import { formatTahunPelajaran } from '../utils/nomor.ts';
	import { validasiAngka } from '../utils/validasi.ts';
	import SuratPklInlineField from './surat_pkl_inline_field.svelte';

	let {
		id,
		label,
		keterangan,
		nilai,
		onSimpan
	}: {
		id: string;
		label: string;
		keterangan?: string;
		nilai: TahunPelajaran;
		onSimpan: (nilai: TahunPelajaran) => void;
	} = $props();

	let sedangEdit = $state(false);
	let draftAwal = $state('');
	let draftAkhir = $state('');
	let galat = $state('');
	let status = $state('');

	const kelasInput =
		'min-h-11 rounded-lg border border-[#e6d9cc] bg-white px-3 text-sm text-[#6f4e37] focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500';

	function mulaiEdit() {
		draftAwal = nilai.awal;
		draftAkhir = nilai.akhir;
		galat = '';
		status = '';
		sedangEdit = true;
	}

	function batal() {
		sedangEdit = false;
		draftAwal = '';
		draftAkhir = '';
		galat = '';
	}

	function simpan(): boolean {
		const pesan =
			validasiAngka('Tahun awal pelajaran', draftAwal) ||
			validasiAngka('Tahun akhir pelajaran', draftAkhir);

		if (pesan) {
			galat = pesan;
			return false;
		}

		onSimpan({
			awal: draftAwal.trim(),
			akhir: draftAkhir.trim()
		});
		galat = '';
		status = `${label} berhasil disimpan.`;
		sedangEdit = false;
		return true;
	}
</script>

<SuratPklInlineField
	{id}
	{label}
	{keterangan}
	sedangEdit={sedangEdit}
	{galat}
	{status}
	onMulai={mulaiEdit}
	onBatal={batal}
	onSimpan={simpan}
>
	{#snippet tampilan()}
		<div
			class="flex min-h-11 w-full items-center rounded-lg border border-[#e6d9cc] bg-[#f4ebe1]/40 px-3 py-2 text-sm break-words text-[#6f4e37]"
		>
			{formatTahunPelajaran(nilai)}
		</div>
	{/snippet}

	{#snippet editor()}
		<div class="flex flex-wrap items-center gap-2 text-sm text-[#6f4e37]">
			<label for={`${id}-awal`} class="sr-only">Tahun awal pelajaran</label>
			<input
				id={`${id}-awal`}
				data-fokus-awal
				type="text"
				inputmode="numeric"
				autocomplete="off"
				bind:value={draftAwal}
				aria-invalid={galat ? 'true' : undefined}
				aria-describedby={galat ? `${id}-galat` : undefined}
				class="{kelasInput} w-24 text-center font-semibold"
			/>
			<span aria-hidden="true" class="font-medium">/</span>
			<label for={`${id}-akhir`} class="sr-only">Tahun akhir pelajaran</label>
			<input
				id={`${id}-akhir`}
				type="text"
				inputmode="numeric"
				autocomplete="off"
				bind:value={draftAkhir}
				aria-invalid={galat ? 'true' : undefined}
				aria-describedby={galat ? `${id}-galat` : undefined}
				class="{kelasInput} w-24 text-center font-semibold"
			/>
		</div>
	{/snippet}
</SuratPklInlineField>
