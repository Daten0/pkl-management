<script lang="ts">
	import type { GrupPkl, OpsiMitraGrup } from '../types.ts';
	import { cariMitraGrup } from '../utils/grup_pkl.ts';

	let {
		open,
		grup,
		mitraList,
		onConfirm,
		onClose
	}: {
		open: boolean;
		grup: GrupPkl | null;
		mitraList: readonly OpsiMitraGrup[];
		onConfirm: () => void;
		onClose: () => void;
	} = $props();

	let namaLokasi = $derived(
		grup ? (cariMitraGrup(grup, mitraList)?.nama ?? 'Belum ditetapkan') : ''
	);

	let dialogEl = $state<HTMLDialogElement>();
	let batalButtonEl = $state<HTMLButtonElement>();

	$effect(() => {
		if (!dialogEl) return;

		if (open && !dialogEl.open) {
			dialogEl.showModal();
			batalButtonEl?.focus();
		} else if (!open && dialogEl.open) {
			dialogEl.close();
		}
	});

	function requestClose() {
		dialogEl?.close();
	}
</script>

<dialog
	bind:this={dialogEl}
	aria-labelledby="hapus-grup-pkl-title"
	onclose={onClose}
	onclick={(event) => {
		if (event.target === dialogEl) requestClose();
	}}
	class="m-auto w-[calc(100%_-_2rem)] max-w-md max-h-[90dvh] overflow-hidden rounded-xl border border-[#e6d9cc] bg-white p-0 text-[#6f4e37] shadow-2xl backdrop:bg-[#6f4e37]/50 backdrop:backdrop-blur-sm"
>
	<div class="flex max-h-[90dvh] flex-col">
		<div class="border-b border-[#e6d9cc] p-4 sm:p-5">
			<h2 id="hapus-grup-pkl-title" class="text-lg font-bold text-[#6f4e37]">Hapus Grup PKL</h2>
		</div>

		<div class="min-h-0 flex-1 overflow-y-auto p-4 sm:p-5">
			<p class="text-sm text-[#6f4e37]/80">
				Apakah Anda yakin ingin menghapus grup PKL di
				<span class="font-semibold text-[#6f4e37]">{namaLokasi}</span> dengan ID
				<span class="font-mono font-semibold break-all text-[#6f4e37]">{grup?.id}</span>? Tindakan
				ini tidak dapat dibatalkan.
			</p>
		</div>

		<div
			class="flex flex-col-reverse gap-2 border-t border-[#e6d9cc] bg-slate-50 p-4 sm:flex-row sm:justify-end"
		>
			<button
				bind:this={batalButtonEl}
				type="button"
				onclick={requestClose}
				class="min-h-11 w-full rounded-lg border border-[#e6d9cc] bg-white px-4 text-sm font-medium text-[#6f4e37] transition-colors hover:bg-[#f4ebe1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 sm:w-auto"
			>
				Batal
			</button>
			<button
				type="button"
				onclick={onConfirm}
				class="min-h-11 w-full rounded-lg bg-red-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 sm:w-auto"
			>
				Hapus
			</button>
		</div>
	</div>
</dialog>
