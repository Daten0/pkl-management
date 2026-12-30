<script lang="ts">
	import { tick } from 'svelte';
	import type {
		GrupPkl,
		OpsiGuruGrup,
		OpsiMitraGrup,
		OpsiSiswaGrup
	} from '../types.ts';
	import {
		cariGuruPembimbing,
		cariKetuaGrup,
		cariMitraGrup,
		formatPeriodeGrup
	} from '../utils/grup_pkl.ts';

	let {
		open,
		grup,
		mitraList,
		siswaList,
		guruList,
		onConfirm,
		onClose
	}: {
		open: boolean;
		grup: GrupPkl | null;
		mitraList: readonly OpsiMitraGrup[];
		siswaList: readonly OpsiSiswaGrup[];
		guruList: readonly OpsiGuruGrup[];
		onConfirm: () => string | null;
		onClose: () => void;
	} = $props();

	let dialogEl = $state<HTMLDialogElement>();
	let batalButtonEl = $state<HTMLButtonElement>();
	let error = $state('');

	let mitra = $derived(grup ? cariMitraGrup(grup, mitraList) : null);
	let ketua = $derived(grup ? cariKetuaGrup(grup, siswaList) : null);
	let guru = $derived(grup ? cariGuruPembimbing(grup, guruList) : null);
	let periode = $derived(grup ? formatPeriodeGrup(grup) : '-');

	$effect(() => {
		if (!dialogEl) return;

		if (open && !dialogEl.open) {
			error = '';
			dialogEl.showModal();
			void tick().then(() => batalButtonEl?.focus({ preventScroll: true }));
		} else if (!open && dialogEl.open) {
			dialogEl.close();
		}
	});

	function handleSubmit(event: SubmitEvent) {
		event.preventDefault();

		const hasilError = onConfirm();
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
	aria-labelledby="verifikasi-grup-pkl-title"
	aria-describedby="verifikasi-grup-pkl-deskripsi"
	onclose={onClose}
	onclick={(event) => {
		if (event.target === dialogEl) requestClose();
	}}
	class="m-auto w-[calc(100%_-_2rem)] max-w-lg max-h-[90dvh] overflow-hidden rounded-xl border border-[#e6d9cc] bg-white p-0 text-[#6f4e37] shadow-2xl backdrop:bg-[#6f4e37]/50 backdrop:backdrop-blur-sm"
>
	<div class="flex max-h-[90dvh] flex-col">
		<div class="border-b border-[#e6d9cc] p-4 sm:p-5">
			<h2 id="verifikasi-grup-pkl-title" class="text-lg font-bold text-[#6f4e37]">
				Verifikasi Grup PKL
			</h2>
			<p id="verifikasi-grup-pkl-deskripsi" class="mt-1 text-xs text-[#8c6b54] sm:text-sm">
				Periksa kembali data grup PKL sebelum melakukan verifikasi.
			</p>
		</div>

		<form onsubmit={handleSubmit} novalidate class="flex min-h-0 flex-1 flex-col">
			<div class="min-h-0 flex-1 space-y-4 overflow-y-auto p-4 sm:p-5">
				<div class="rounded-lg border border-[#e6d9cc] bg-slate-50 p-3 sm:p-4">
					<dl class="grid grid-cols-1 gap-3 sm:grid-cols-2">
						<div class="min-w-0 sm:col-span-2">
							<dt class="text-xs text-[#6f4e37]/70">Lokasi PKL</dt>
							<dd class="mt-0.5 break-words text-sm font-medium text-[#6f4e37]">
								{mitra?.nama ?? 'Belum ditetapkan'}
							</dd>
						</div>
						<div class="min-w-0">
							<dt class="text-xs text-[#6f4e37]/70">Program Keahlian</dt>
							<dd class="mt-0.5 break-words text-sm text-[#6f4e37]">
								{grup?.programKeahlian ?? '-'}
							</dd>
						</div>
						<div class="min-w-0">
							<dt class="text-xs text-[#6f4e37]/70">Periode PKL</dt>
							<dd class="mt-0.5 break-words text-sm text-[#6f4e37]">{periode}</dd>
						</div>
						<div class="min-w-0">
							<dt class="text-xs text-[#6f4e37]/70">Jumlah Anggota</dt>
							<dd class="mt-0.5 text-sm text-[#6f4e37]">
								{grup?.anggotaIds.length ?? 0} siswa
							</dd>
						</div>
						<div class="min-w-0">
							<dt class="text-xs text-[#6f4e37]/70">Ketua Kelompok</dt>
							<dd class="mt-0.5 break-words text-sm text-[#6f4e37]">
								{ketua?.nama ?? 'Belum ada ketua'}
							</dd>
						</div>
						<div class="min-w-0 sm:col-span-2">
							<dt class="text-xs text-[#6f4e37]/70">Guru Pembimbing</dt>
							<dd class="mt-0.5 break-words text-sm text-[#6f4e37]">
								{guru?.nama ?? 'Belum ditetapkan'}
							</dd>
						</div>
					</dl>
				</div>

				<p
					class="rounded-lg border border-orange-200 bg-orange-50 px-3 py-2 text-xs text-[#6f4e37]/80"
					role="status"
				>
					Verifikasi bersifat final. Setelah diverifikasi, status grup menjadi
					<span class="font-semibold text-green-700">Sudah Diverifikasi</span> dan seluruh data
					grup tidak dapat diubah lagi. Tindakan ini tidak dapat dibatalkan.
				</p>

				{#if error}
					<p
						class="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700"
						role="alert"
					>
						{error}
					</p>
				{/if}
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
					type="submit"
					disabled={!grup}
					class="min-h-11 w-full rounded-lg bg-orange-500 px-5 text-sm font-semibold text-white transition-colors hover:bg-orange-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
				>
					Verifikasi
				</button>
			</div>
		</form>
	</div>
</dialog>
