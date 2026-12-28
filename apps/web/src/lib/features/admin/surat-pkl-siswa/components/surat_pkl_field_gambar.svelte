<script lang="ts">
	import type { GambarDigital } from '../types.ts';
	import SuratPklInlineField from './surat_pkl_inline_field.svelte';
	import SuratPklUnggahGambar from './surat_pkl_unggah_gambar.svelte';

	let {
		id,
		label,
		keterangan,
		nilai,
		campurLatar = false,
		onSimpan
	}: {
		id: string;
		label: string;
		keterangan?: string;
		nilai: GambarDigital | null;
		campurLatar?: boolean;
		onSimpan: (nilai: GambarDigital | null) => void;
	} = $props();

	let sedangEdit = $state(false);
	let draft = $state<GambarDigital | null>(null);
	let status = $state('');

	function mulaiEdit() {
		draft = nilai;
		status = '';
		sedangEdit = true;
	}

	function batal() {
		sedangEdit = false;
		draft = null;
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
	{status}
	onMulai={mulaiEdit}
	onBatal={batal}
	onSimpan={simpan}
>
	{#snippet tampilan()}
		{#if nilai}
			<div
				class="flex min-h-16 w-full items-center gap-3 rounded-lg border border-[#e6d9cc] bg-[#f4ebe1]/40 px-3 py-2"
			>
				<div
					class="flex h-14 w-20 shrink-0 items-center justify-center overflow-hidden rounded-md border border-[#e6d9cc] bg-white p-1"
				>
					<img
						src={nilai.dataUrl}
						alt={`Pratinjau ${label.toLowerCase()}`}
						class="max-h-full max-w-full object-contain {campurLatar ? 'mix-blend-multiply' : ''}"
					/>
				</div>
				<p class="min-w-0 truncate text-sm text-[#6f4e37]" title={nilai.namaFile}>
					{nilai.namaFile}
				</p>
			</div>
		{:else}
			<div
				class="flex min-h-11 w-full items-center rounded-lg border border-[#e6d9cc] bg-[#f4ebe1]/40 px-3 py-2 text-sm text-[#8c6b54]"
			>
				Belum ada gambar.
			</div>
		{/if}
	{/snippet}

	{#snippet editor()}
		<SuratPklUnggahGambar
			id={`${id}-berkas`}
			{label}
			gambar={draft}
			{campurLatar}
			onUbah={(gambar) => (draft = gambar)}
		/>
	{/snippet}
</SuratPklInlineField>
