<script lang="ts">
	import { tick } from 'svelte';
	import { formatKelas } from '#lib/utils/kelas.ts';
	import type { GrupPkl, OpsiSiswaGrup } from '../../types.ts';
	import { cariAnggotaGrup, cariKetuaGrup } from '../../utils/grup_pkl.ts';

	let {
		open,
		grup,
		siswaList,
		onConfirm,
		onClose
	}: {
		open: boolean;
		grup: GrupPkl | null;
		siswaList: readonly OpsiSiswaGrup[];
		onConfirm: (ketuaId: string) => string | null;
		onClose: () => void;
	} = $props();

	let dialogEl = $state<HTMLDialogElement>();
	let selectedKetuaId = $state('');
	let error = $state('');

	let anggota = $derived(grup ? cariAnggotaGrup(grup, siswaList) : []);
	let ketuaSaatIni = $derived(grup ? cariKetuaGrup(grup, siswaList) : null);

	$effect(() => {
		if (!dialogEl) return;

		if (open && !dialogEl.open) {
			selectedKetuaId = grup?.ketuaId ?? '';
			error = '';
			dialogEl.showModal();
			void tick().then(() => {
				const checked = dialogEl?.querySelector<HTMLInputElement>(
					'input[name="ketua-grup-pkl-detail"]:checked'
				);
				const pertama = dialogEl?.querySelector<HTMLInputElement>(
					'input[name="ketua-grup-pkl-detail"]'
				);
				(checked ?? pertama)?.focus({ preventScroll: true });
			});
		} else if (!open && dialogEl.open) {
			dialogEl.close();
		}
	});

	function handleSubmit(event: SubmitEvent) {
		event.preventDefault();

		const ketuaId = selectedKetuaId.trim();
		if (!ketuaId) {
			error = 'Pilih ketua kelompok dari anggota terpilih.';
			return;
		}

		if (!anggota.some((member) => member.id === ketuaId)) {
			error = 'Ketua kelompok harus berasal dari anggota terpilih.';
			return;
		}

		const hasilError = onConfirm(ketuaId);
		if (hasilError) {
			error = hasilError;
		}
	}

	function requestClose() {
		dialogEl?.close();
	}
</script>

<dialog
	bind:this={dialogEl}
	aria-labelledby="ketua-grup-pkl-detail-title"
	onclose={onClose}
	onclick={(event) => {
		if (event.target === dialogEl) requestClose();
	}}
	class="m-auto w-[calc(100%_-_2rem)] max-w-lg max-h-[90dvh] overflow-hidden rounded-xl border border-[#e6d9cc] bg-white p-0 text-[#6f4e37] shadow-2xl backdrop:bg-[#6f4e37]/50 backdrop:backdrop-blur-sm"
>
	<div class="flex max-h-[90dvh] flex-col">
		<div class="flex items-start justify-between gap-3 border-b border-[#e6d9cc] p-4 sm:items-center sm:p-5">
			<div class="min-w-0">
				<h2 id="ketua-grup-pkl-detail-title" class="text-lg font-bold text-[#6f4e37]">
					{ketuaSaatIni ? 'Ubah Ketua Kelompok' : 'Pilih Ketua Kelompok'}
				</h2>
				<p class="mt-1 text-xs text-[#8c6b54] sm:text-sm">
					Ketua kelompok harus dipilih dari anggota kelompok yang terdaftar.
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
				{#if anggota.length === 0}
					<p
						role="status"
						class="rounded-lg border-2 border-dashed border-[#e6d9cc] bg-slate-50 px-4 py-8 text-center text-sm italic text-[#6f4e37]/60"
					>
						Belum ada anggota kelompok. Tambahkan anggota terlebih dahulu.
					</p>
				{:else}
					<fieldset class="min-w-0">
						<legend class="mb-2 text-sm font-medium text-[#6f4e37]">Pilih Ketua Kelompok</legend>
						<div class="flex flex-col gap-2">
							{#each anggota as member (member.id)}
								<label
									class="flex min-h-11 cursor-pointer items-start gap-3 rounded-lg border p-3 transition-colors {selectedKetuaId ===
									member.id
										? 'border-orange-300 bg-orange-50'
										: 'border-[#e6d9cc] bg-white hover:bg-orange-50/40'}"
								>
									<input
										type="radio"
										name="ketua-grup-pkl-detail"
										value={member.id}
										checked={selectedKetuaId === member.id}
										onchange={() => {
											selectedKetuaId = member.id;
											error = '';
										}}
										aria-label={`Jadikan ${member.nama} ketua kelompok`}
										class="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-orange-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2"
									/>
									<span class="min-w-0 flex-1">
										<span class="block break-words text-sm font-medium text-[#6f4e37]">
											{member.nama}
										</span>
										<span class="mt-0.5 block break-all font-mono text-xs text-[#6f4e37]/70">
											{member.nis} · {formatKelas(member.kelas)}
										</span>
									</span>
								</label>
							{/each}
						</div>
					</fieldset>
				{/if}

				{#if error}
					<p class="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700" role="alert">
						{error}
					</p>
				{/if}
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
					disabled={anggota.length === 0}
					class="min-h-11 w-full rounded-lg bg-orange-500 px-5 text-sm font-semibold text-white transition-colors hover:bg-orange-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
				>
					Simpan
				</button>
			</div>
		</form>
	</div>
</dialog>
