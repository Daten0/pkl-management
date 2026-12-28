<script lang="ts">
	import { IDENTITAS_SURAT } from '../constants.ts';
	import { bulanRomawi, formatNomorSurat } from '../utils/nomor.ts';
	import { validasiAngka } from '../utils/validasi.ts';
	import SuratPklInlineField from './surat_pkl_inline_field.svelte';

	let {
		id,
		label,
		keterangan,
		nilai,
		tanggalSurat,
		onSimpan
	}: {
		id: string;
		label: string;
		keterangan?: string;
		nilai: string;
		tanggalSurat: Date | null;
		onSimpan: (nilai: string) => void;
	} = $props();

	let sedangEdit = $state(false);
	let draft = $state('');
	let galat = $state('');
	let status = $state('');

	const nomorLengkap = $derived(formatNomorSurat({ nomorUrutSurat: nilai }, tanggalSurat));
	const bulanDanTahun = $derived(
		tanggalSurat
			? `${bulanRomawi(tanggalSurat.getMonth() + 1)} /${tanggalSurat.getFullYear()}`
			: '... /...'
	);

	const kelasInput =
		'min-h-11 rounded-lg border border-[#e6d9cc] bg-white px-3 text-sm text-[#6f4e37] focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500';

	function mulaiEdit() {
		draft = nilai;
		galat = '';
		status = '';
		sedangEdit = true;
	}

	function batal() {
		sedangEdit = false;
		draft = '';
		galat = '';
	}

	function simpan(): boolean {
		const pesan = validasiAngka('Nomor urut surat', draft);
		if (pesan) {
			galat = pesan;
			return false;
		}

		onSimpan(draft.trim());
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
			{nomorLengkap}
		</div>
	{/snippet}

	{#snippet editor()}
		<div class="flex flex-wrap items-center gap-x-2 gap-y-2 text-sm text-[#6f4e37]">
			<span class="whitespace-nowrap font-medium">{IDENTITAS_SURAT.prefixNomor} /</span>
			<label for={`${id}-urut`} class="sr-only">Nomor urut surat</label>
			<input
				id={`${id}-urut`}
				data-fokus-awal
				type="text"
				inputmode="numeric"
				autocomplete="off"
				bind:value={draft}
				aria-invalid={galat ? 'true' : undefined}
				aria-describedby={galat ? `${id}-galat` : undefined}
				class="{kelasInput} w-24 text-center font-semibold"
			/>
			<span class="whitespace-nowrap font-medium">
				/ {IDENTITAS_SURAT.kodeSekolahNomor} / {bulanDanTahun}
			</span>
		</div>
	{/snippet}
</SuratPklInlineField>
