<script lang="ts">
	import { tick } from 'svelte';
	import type { GrupPkl, OpsiMitraGrup, OpsiPencarianGrup } from '../../types.ts';
	import { cariMitraGrup } from '../../utils/grup_pkl.ts';
	import GrupPklSearchableSelect from '../grup_pkl_searchable_select.svelte';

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
		onConfirm: (mitraId: string) => string | null;
		onClose: () => void;
	} = $props();

	let dialogEl = $state<HTMLDialogElement>();
	let selectedMitraId = $state('');
	let error = $state('');

	let opsiMitra = $derived<OpsiPencarianGrup[]>(
		grup
			? mitraList
					.filter((mitra) => mitra.programKeahlian === grup.programKeahlian)
					.map((mitra) => ({
						id: mitra.id,
						label: mitra.nama,
						teksCari: mitra.nama
					}))
			: []
	);
	let mitraSaatIni = $derived(grup ? cariMitraGrup(grup, mitraList) : null);

	$effect(() => {
		if (!dialogEl) return;

		if (open && !dialogEl.open) {
			selectedMitraId = grup?.mitraId ?? '';
			error = '';
			dialogEl.showModal();
			void tick().then(() =>
				dialogEl?.querySelector<HTMLInputElement>('#edit-lokasi-grup-pkl')?.focus()
			);
		} else if (!open && dialogEl.open) {
			dialogEl.close();
		}
	});

	function handleSubmit(event: SubmitEvent) {
		event.preventDefault();

		const mitraId = selectedMitraId.trim();
		if (!mitraId) {
			error = 'Lokasi PKL wajib dipilih.';
			dialogEl?.querySelector<HTMLInputElement>('#edit-lokasi-grup-pkl')?.focus();
			return;
		}

		const hasilError = onConfirm(mitraId);
		if (hasilError) {
			error = hasilError;
			dialogEl?.querySelector<HTMLInputElement>('#edit-lokasi-grup-pkl')?.focus();
		}
	}

	function requestClose() {
		dialogEl?.close();
	}
</script>

<dialog
	bind:this={dialogEl}
	aria-labelledby="edit-lokasi-grup-pkl-title"
	onclose={onClose}
	onclick={(event) => {
		if (event.target === dialogEl) requestClose();
	}}
	class="m-auto w-[calc(100%_-_2rem)] max-w-lg max-h-[90dvh] overflow-hidden rounded-xl border border-[#e6d9cc] bg-white p-0 text-[#6f4e37] shadow-2xl backdrop:bg-[#6f4e37]/50 backdrop:backdrop-blur-sm"
>
	<div class="flex max-h-[90dvh] flex-col">
		<div class="flex items-start justify-between gap-3 border-b border-[#e6d9cc] p-4 sm:items-center sm:p-5">
			<div class="min-w-0">
				<h2 id="edit-lokasi-grup-pkl-title" class="text-lg font-bold text-[#6f4e37]">
					Ubah Lokasi PKL
				</h2>
				<p class="mt-1 text-xs text-[#8c6b54] sm:text-sm">
					Pilih lokasi PKL yang sesuai dengan program keahlian grup.
				</p>
			</div>
			<button
				type="button"
				onclick={requestClose}
				aria-label="Tutup dialog"
				class="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-[#6f4e37]/60 transition-colors hover:bg-orange-50 hover:text-orange-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
			>
				<svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
				</svg>
			</button>
		</div>

		<form onsubmit={handleSubmit} novalidate class="flex min-h-0 flex-1 flex-col">
			<div class="min-h-0 flex-1 space-y-4 overflow-y-auto p-4 sm:p-5">
				<div class="rounded-lg border border-[#e6d9cc] bg-slate-50 p-3 sm:p-4">
					<dl class="grid grid-cols-1 gap-3 sm:grid-cols-2">
						<div class="min-w-0 sm:col-span-2">
							<dt class="text-xs text-[#6f4e37]/70">Lokasi Saat Ini</dt>
							<dd class="mt-0.5 break-words text-sm font-medium text-[#6f4e37]">
								{mitraSaatIni?.nama ?? 'Belum ditetapkan'}
							</dd>
						</div>
						<div class="min-w-0">
							<dt class="text-xs text-[#6f4e37]/70">Program Keahlian</dt>
							<dd class="mt-0.5 break-words text-sm text-[#6f4e37]">
								{grup?.programKeahlian ?? '-'}
							</dd>
						</div>
						<div class="min-w-0">
							<dt class="text-xs text-[#6f4e37]/70">Status</dt>
							<dd class="mt-0.5 text-sm text-[#6f4e37]">{grup?.status ?? '-'}</dd>
						</div>
					</dl>
				</div>

				<div>
					<label for="edit-lokasi-grup-pkl" class="mb-1 block text-sm font-medium text-[#6f4e37]">
						Lokasi PKL
					</label>
					{#key open}
						<GrupPklSearchableSelect
							id="edit-lokasi-grup-pkl"
							value={selectedMitraId}
							opsi={opsiMitra}
							placeholder="Ketik nama lokasi PKL..."
							error={Boolean(error)}
							describedBy={error ? 'edit-lokasi-grup-pkl-error' : 'edit-lokasi-grup-pkl-bantuan'}
							pesanKosong="Lokasi PKL tidak ditemukan."
							onSelect={(id) => {
								selectedMitraId = id;
								error = '';
							}}
						/>
					{/key}
					{#if error}
						<p id="edit-lokasi-grup-pkl-error" class="mt-1 text-xs text-red-600" role="alert">
							{error}
						</p>
					{:else}
						<p id="edit-lokasi-grup-pkl-bantuan" class="mt-1 text-xs text-[#8c6b54]">
							Ketik nama lokasi untuk menyaring pilihan, lalu pilih salah satu hasil.
						</p>
					{/if}
				</div>
			</div>

			<div class="flex flex-col-reverse gap-2 border-t border-[#e6d9cc] bg-slate-50 p-4 sm:flex-row sm:justify-end">
				<button
					type="button"
					onclick={requestClose}
					class="min-h-11 w-full rounded-lg border border-[#e6d9cc] bg-white px-4 text-sm font-medium text-[#6f4e37] transition-colors hover:bg-[#f4ebe1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 sm:w-auto"
				>
					Batal
				</button>
				<button
					type="submit"
					class="min-h-11 w-full rounded-lg bg-orange-500 px-5 text-sm font-semibold text-white transition-colors hover:bg-orange-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 sm:w-auto"
				>
					Simpan
				</button>
			</div>
		</form>
	</div>
</dialog>
