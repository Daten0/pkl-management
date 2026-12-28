<script lang="ts">
	import SuratPklInlineField from './surat_pkl_inline_field.svelte';

	let {
		id,
		label,
		keterangan,
		nilai,
		validasi,
		autocomplete = 'off',
		onSimpan
	}: {
		id: string;
		label: string;
		keterangan?: string;
		nilai: string;
		validasi: (nilai: string) => string;
		autocomplete?: 'off' | 'name';
		onSimpan: (nilai: string) => void;
	} = $props();

	let sedangEdit = $state(false);
	let draft = $state('');
	let galat = $state('');
	let status = $state('');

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
		const pesan = validasi(draft);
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
	galat={galat}
	status={status}
	onMulai={mulaiEdit}
	onBatal={batal}
	onSimpan={simpan}
>
	{#snippet tampilan()}
		<div
			class="flex min-h-11 w-full items-center rounded-lg border border-[#e6d9cc] bg-[#f4ebe1]/40 px-3 py-2 text-sm break-words text-[#6f4e37]"
		>
			{nilai}
		</div>
	{/snippet}

	{#snippet editor()}
		<label for={`${id}-input`} class="sr-only">{label}</label>
		<input
			id={`${id}-input`}
			data-fokus-awal
			type="text"
			{autocomplete}
			bind:value={draft}
			aria-invalid={galat ? 'true' : undefined}
			aria-describedby={galat ? `${id}-galat` : undefined}
			class="min-h-11 w-full rounded-lg border bg-white px-3 text-sm text-[#6f4e37] focus:outline-none focus:ring-1 {galat
				? 'border-red-500 focus:border-red-500 focus:ring-red-500'
				: 'border-[#e6d9cc] focus:border-orange-500 focus:ring-orange-500'}"
		/>
	{/snippet}
</SuratPklInlineField>
