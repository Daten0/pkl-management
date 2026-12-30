<script lang="ts">
	import { DAFTAR_UKURAN_KERTAS } from '../constants.ts';
	import type { IdUkuranKertas } from '../types.ts';
	import { formatUkuranKertas } from '../utils/kertas.ts';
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
		nilai: IdUkuranKertas;
		onSimpan: (nilai: IdUkuranKertas) => void;
	} = $props();

	let sedangEdit = $state(false);
	let draft = $state<IdUkuranKertas>('A4');
	let status = $state('');

	function mulaiEdit() {
		draft = nilai;
		status = '';
		sedangEdit = true;
	}

	function batal() {
		sedangEdit = false;
	}

	function ubahPilihan(event: Event) {
		draft = (event.currentTarget as HTMLSelectElement).value as IdUkuranKertas;
	}

	function simpan(): boolean {
		onSimpan(draft);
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
	status={status}
	onMulai={mulaiEdit}
	onBatal={batal}
	onSimpan={simpan}
>
	{#snippet tampilan()}
		<div
			class="flex min-h-11 w-full items-center rounded-lg border border-[#e6d9cc] bg-[#f4ebe1]/40 px-3 py-2 text-sm break-words text-[#6f4e37]"
		>
			{formatUkuranKertas(nilai)}
		</div>
	{/snippet}

	{#snippet editor()}
		<label for={`${id}-input`} class="sr-only">{label}</label>
		<select
			id={`${id}-input`}
			data-fokus-awal
			value={draft}
			onchange={ubahPilihan}
			class="min-h-11 w-full rounded-lg border border-[#e6d9cc] bg-white px-3 text-sm text-[#6f4e37] focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
		>
			{#each DAFTAR_UKURAN_KERTAS as ukuran (ukuran.id)}
				<option value={ukuran.id}>
					{ukuran.label} — {ukuran.lebarMm} × {ukuran.tinggiMm} mm
				</option>
			{/each}
		</select>
	{/snippet}
</SuratPklInlineField>
