<script lang="ts">
	import { tick } from 'svelte';
	import type { GrupPkl, OpsiGuruGrup } from '../types.ts';
	import { cariGuruPembimbing, saringGuruUntukProgram } from '../utils/grup_pkl.ts';

	let {
		open,
		grup,
		guruList,
		mode,
		pesan = '',
		onConfirm,
		onClose
	}: {
		open: boolean;
		grup: GrupPkl | null;
		guruList: readonly OpsiGuruGrup[];
		mode: 'pilih' | 'verifikasi';
		pesan?: string;
		onConfirm: (guruId: string) => string | null;
		onClose: () => void;
	} = $props();

	let dialogEl = $state<HTMLDialogElement>();
	let guruSelectEl = $state<HTMLSelectElement>();
	let selectedGuruId = $state('');
	let error = $state('');

	let opsiGuru = $derived(
		grup ? saringGuruUntukProgram(grup.programKeahlian, guruList) : []
	);
	let guruSaatIni = $derived(grup ? cariGuruPembimbing(grup, guruList) : null);
	let judul = $derived.by(() => {
		if (mode === 'verifikasi') return 'Tetapkan Guru Pembimbing';
		return guruSaatIni ? 'Ubah Guru Pembimbing' : 'Pilih Guru Pembimbing';
	});
	let pesanKonteks = $derived(
		pesan ||
			(mode === 'verifikasi'
				? 'Guru pembimbing wajib ditetapkan sebelum grup ini dapat diverifikasi.'
				: '')
	);

	$effect(() => {
		if (!dialogEl) return;

		if (open && !dialogEl.open) {
			const idSaatIni = grup?.guruPembimbingId ?? '';
			selectedGuruId = opsiGuru.some((guru) => guru.id === idSaatIni) ? idSaatIni : '';
			error = '';
			dialogEl.showModal();
			void tick().then(() => guruSelectEl?.focus());
		} else if (!open && dialogEl.open) {
			dialogEl.close();
		}
	});

	function handleSubmit(event: SubmitEvent) {
		event.preventDefault();

		const guruId = selectedGuruId.trim();
		if (!guruId) {
			error = 'Guru pembimbing wajib dipilih.';
			guruSelectEl?.focus();
			return;
		}

		const hasilError = onConfirm(guruId);
		if (hasilError) {
			error = hasilError;
			guruSelectEl?.focus();
		}
	}

	function requestClose() {
		dialogEl?.close();
	}
</script>

<dialog
	bind:this={dialogEl}
	aria-labelledby="guru-grup-pkl-title"
	aria-describedby="guru-grup-pkl-deskripsi"
	onclose={onClose}
	onclick={(event) => {
		if (event.target === dialogEl) requestClose();
	}}
	class="m-auto w-[calc(100%_-_2rem)] max-w-lg max-h-[90dvh] overflow-hidden rounded-xl border border-[#e6d9cc] bg-white p-0 text-[#6f4e37] shadow-2xl backdrop:bg-[#6f4e37]/50 backdrop:backdrop-blur-sm"
>
	<div class="flex max-h-[90dvh] flex-col">
		<div
			class="flex items-start justify-between gap-3 border-b border-[#e6d9cc] p-4 sm:items-center sm:p-5"
		>
			<div class="min-w-0">
				<h2 id="guru-grup-pkl-title" class="text-lg font-bold text-[#6f4e37]">{judul}</h2>
				<p id="guru-grup-pkl-deskripsi" class="mt-1 text-xs text-[#8c6b54] sm:text-sm">
					Pilih guru pembimbing yang sesuai dengan program keahlian grup PKL.
				</p>
			</div>
			<button
				type="button"
				onclick={requestClose}
				aria-label="Tutup dialog"
				class="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-[#6f4e37]/60 transition-colors hover:bg-orange-50 hover:text-orange-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
			>
				<svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M6 18L18 6M6 6l12 12"
					/>
				</svg>
			</button>
		</div>

		<form onsubmit={handleSubmit} novalidate class="flex min-h-0 flex-1 flex-col">
			<div class="min-h-0 flex-1 space-y-4 overflow-y-auto p-4 sm:p-5">
				{#if pesanKonteks}
					<p
						class="rounded-lg border border-orange-200 bg-orange-50 px-3 py-2 text-xs text-[#6f4e37]/80"
						role="status"
					>
						{pesanKonteks}
						{#if mode === 'verifikasi'}
							Setelah guru disimpan, lakukan verifikasi melalui menu Aksi.
						{/if}
					</p>
				{/if}

				<div class="rounded-lg border border-[#e6d9cc] bg-slate-50 p-3 sm:p-4">
					<dl class="grid grid-cols-1 gap-3 sm:grid-cols-2">
						<div class="min-w-0 sm:col-span-2">
							<dt class="text-xs text-[#6f4e37]/70">Lokasi PKL</dt>
							<dd class="mt-0.5 break-words text-sm font-medium text-[#6f4e37]">
								{grup?.namaLokasiPkl ?? '-'}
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
					<label for="guru-grup-pkl" class="mb-1 block text-sm font-medium text-[#6f4e37]">
						Guru Pembimbing
					</label>
					<select
						bind:this={guruSelectEl}
						id="guru-grup-pkl"
						value={selectedGuruId}
						disabled={opsiGuru.length === 0}
						onchange={(event) => {
							selectedGuruId = (event.currentTarget as HTMLSelectElement).value;
							error = '';
						}}
						aria-invalid={error ? 'true' : undefined}
						aria-describedby={error ? 'guru-grup-pkl-error' : 'guru-grup-pkl-bantuan'}
						class="h-11 w-full rounded-lg border bg-white px-3 text-base text-[#6f4e37] focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-[#6f4e37]/50 sm:text-sm {error
							? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
							: 'border-[#e6d9cc] focus:border-orange-500 focus:ring-orange-500/30'}"
					>
						<option value="" disabled>
							{#if opsiGuru.length === 0}
								Tidak ada guru pembimbing untuk program ini
							{:else}
								Pilih guru pembimbing
							{/if}
						</option>
						{#each opsiGuru as guru (guru.id)}
							<option value={guru.id}>{guru.nama} — NIP {guru.nip}</option>
						{/each}
					</select>
					{#if error}
						<p id="guru-grup-pkl-error" class="mt-1 text-xs text-red-600" role="alert">
							{error}
						</p>
					{:else}
						<p id="guru-grup-pkl-bantuan" class="mt-1 text-xs text-[#8c6b54]">
							{#if opsiGuru.length === 0}
								Belum ada guru dengan program keahlian {grup?.programKeahlian ?? ''}.
							{:else}
								Hanya guru dengan program keahlian {grup?.programKeahlian ?? ''} yang dapat
								dipilih. Perubahan guru tidak mengubah status verifikasi grup.
							{/if}
						</p>
					{/if}
				</div>
			</div>

			<div
				class="flex flex-col-reverse gap-2 border-t border-[#e6d9cc] bg-slate-50 p-4 sm:flex-row sm:justify-end"
			>
				<button
					type="button"
					onclick={requestClose}
					class="min-h-11 w-full rounded-lg border border-[#e6d9cc] bg-white px-4 text-sm font-medium text-[#6f4e37] transition-colors hover:bg-[#f4ebe1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 sm:w-auto"
				>
					Batal
				</button>
				<button
					type="submit"
					disabled={opsiGuru.length === 0}
					class="min-h-11 w-full rounded-lg bg-orange-500 px-5 text-sm font-semibold text-white transition-colors hover:bg-orange-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
				>
					Simpan
				</button>
			</div>
		</form>
	</div>
</dialog>
