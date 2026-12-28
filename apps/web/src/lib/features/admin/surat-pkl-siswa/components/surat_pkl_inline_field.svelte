<script lang="ts">
	import { tick, type Snippet } from 'svelte';

	let {
		id,
		label,
		keterangan,
		sedangEdit,
		galat = '',
		status = '',
		onMulai,
		onBatal,
		onSimpan,
		tampilan,
		editor
	}: {
		id: string;
		label: string;
		keterangan?: string;
		sedangEdit: boolean;
		galat?: string;
		status?: string;
		onMulai: () => void;
		onBatal: () => void;
		onSimpan: () => boolean;
		tampilan: Snippet;
		editor: Snippet;
	} = $props();

	let rootEl = $state<HTMLDivElement>();
	let editButtonEl = $state<HTMLButtonElement>();

	const idGalat = $derived(`${id}-galat`);

	function fokusInputPertama() {
		const input = rootEl?.querySelector<HTMLElement>('[data-fokus-awal]');
		if (!input) return;

		input.focus();
		if (
			input instanceof HTMLInputElement &&
			['text', 'search', 'number', 'tel', 'url'].includes(input.type)
		) {
			input.select();
		}
	}

	async function mulaiEdit() {
		onMulai();
		await tick();
		fokusInputPertama();
	}

	async function batal() {
		onBatal();
		await tick();
		editButtonEl?.focus();
	}

	async function simpan() {
		const berhasil = onSimpan();
		await tick();

		if (berhasil) {
			editButtonEl?.focus();
		} else {
			fokusInputPertama();
		}
	}

	function handleKeydown(event: KeyboardEvent) {
		if (!sedangEdit || event.defaultPrevented || event.isComposing) return;

		if (event.key === 'Escape') {
			event.preventDefault();
			void batal();
			return;
		}

		if (event.key !== 'Enter') return;

		const target = event.target;
		if (target instanceof HTMLButtonElement || target instanceof HTMLTextAreaElement) return;
		if (target instanceof HTMLInputElement && target.type === 'file') return;

		event.preventDefault();
		void simpan();
	}

	function pasangPemantauKetikan(node: HTMLElement) {
		node.addEventListener('keydown', handleKeydown);
		return {
			destroy() {
				node.removeEventListener('keydown', handleKeydown);
			}
		};
	}
</script>

<div bind:this={rootEl} use:pasangPemantauKetikan class="min-w-0">
	<div class="flex items-start gap-3">
		<div class="min-w-0 flex-1">
			<span class="block text-sm font-medium text-[#6f4e37]">{label}</span>
			{#if keterangan}
				<p class="mt-0.5 text-xs leading-relaxed text-[#8c6b54]">{keterangan}</p>
			{/if}

			<div class="mt-2">
				{#if sedangEdit}
					{@render editor()}
				{:else}
					{@render tampilan()}
				{/if}
			</div>
		</div>

		{#if !sedangEdit}
			<button
				bind:this={editButtonEl}
				type="button"
				onclick={mulaiEdit}
				aria-label={`Ubah ${label}`}
				class="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#e6d9cc] bg-white text-[#6f4e37] transition-colors hover:bg-orange-50 hover:text-orange-600 focus-visible:ring-2 focus-visible:ring-orange-500/40 focus-visible:outline-none"
			>
				<svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
					/>
				</svg>
			</button>
		{/if}
	</div>

	{#if sedangEdit}
		<div class="mt-3 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
			<button
				type="button"
				onclick={batal}
				class="inline-flex min-h-11 w-full items-center justify-center rounded-lg border border-[#e6d9cc] bg-white px-4 text-sm font-medium text-[#6f4e37] transition-colors hover:bg-[#f4ebe1] focus-visible:ring-2 focus-visible:ring-orange-500/40 focus-visible:outline-none sm:w-auto"
			>
				Batal
			</button>
			<button
				type="button"
				onclick={simpan}
				class="inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-orange-500 px-4 text-sm font-semibold text-white transition-colors hover:bg-orange-600 focus-visible:ring-2 focus-visible:ring-orange-500/40 focus-visible:outline-none sm:w-auto"
			>
				Simpan
			</button>
		</div>
	{/if}

	{#if galat}
		<p id={idGalat} role="alert" class="mt-2 text-sm text-red-600">{galat}</p>
	{/if}

	{#if status && !sedangEdit}
		<p role="status" class="mt-1 text-xs text-green-700">{status}</p>
	{/if}
</div>
