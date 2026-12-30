<script lang="ts">
	import type {
		MitraKontrak,
		MitraLokasi,
		MitraPerpanjangErrors,
		MitraPerpanjangValues,
		StatusKontrak
	} from '../types.ts';
	import {
		formatPeriodeKontrak,
		isTanggalIsoValid,
		parsePerpanjangKontrak,
		statusKontrak
	} from '../utils/kontrak.ts';

	let {
		open,
		mitra,
		hariIni,
		onSave,
		onClose
	}: {
		open: boolean;
		mitra: MitraLokasi | null;
		hariIni: string;
		onSave: (kontrak: MitraKontrak) => void;
		onClose: () => void;
	} = $props();

	let dialogEl = $state<HTMLDialogElement>();
	let mulaiInputEl = $state<HTMLInputElement>();
	let formValues = $state<MitraPerpanjangValues>({
		kontrakMulai: '',
		kontrakBerakhir: ''
	});
	let errors = $state<MitraPerpanjangErrors>({});

	const statusSaatIni = $derived(
		mitra ? statusKontrak(mitra.kontrak, hariIni) : null
	);

	const perkiraanStatus = $derived.by<StatusKontrak | null>(() => {
		if (
			!isTanggalIsoValid(formValues.kontrakMulai) ||
			!isTanggalIsoValid(formValues.kontrakBerakhir) ||
			formValues.kontrakBerakhir < formValues.kontrakMulai
		) {
			return null;
		}

		return statusKontrak(
			{ mulai: formValues.kontrakMulai, berakhir: formValues.kontrakBerakhir },
			hariIni
		);
	});

	$effect(() => {
		if (!dialogEl) return;

		if (open && !dialogEl.open) {
			formValues = {
				kontrakMulai: mitra?.kontrak.mulai ?? '',
				kontrakBerakhir: mitra?.kontrak.berakhir ?? ''
			};
			errors = {};
			dialogEl.showModal();
			mulaiInputEl?.focus();
		} else if (!open && dialogEl.open) {
			dialogEl.close();
		}
	});

	function updateField(field: keyof MitraPerpanjangValues, value: string) {
		formValues[field] = value;
		if (errors[field]) {
			const nextErrors = { ...errors };
			delete nextErrors[field];
			errors = nextErrors;
		}
	}

	function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		if (!mitra) return;

		const result = parsePerpanjangKontrak(formValues, mitra.kontrak, hariIni);
		errors = result.errors;

		if (!result.data) {
			return;
		}

		onSave(result.data);
	}

	function requestClose() {
		dialogEl?.close();
	}
</script>

<dialog
	bind:this={dialogEl}
	aria-labelledby="mitra-perpanjang-title"
	onclose={onClose}
	onclick={(event) => {
		if (event.target === dialogEl) requestClose();
	}}
	class="m-auto w-[calc(100%_-_2rem)] max-w-lg max-h-[90dvh] overflow-hidden rounded-xl border border-[#e6d9cc] bg-white p-0 text-[#6f4e37] shadow-2xl backdrop:bg-[#6f4e37]/50 backdrop:backdrop-blur-sm"
>
	<div class="flex max-h-[90dvh] flex-col">
		<div class="flex items-center justify-between border-b border-[#e6d9cc] p-4 sm:p-5">
			<h2 id="mitra-perpanjang-title" class="text-lg font-bold text-[#6f4e37]">
				Perpanjang Kontrak MoU
			</h2>
			<button
				type="button"
				onclick={requestClose}
				aria-label="Tutup"
				class="inline-flex h-11 w-11 items-center justify-center rounded-lg text-[#6f4e37]/60 transition-colors hover:bg-orange-50 hover:text-orange-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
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
				{#if mitra}
					<div class="rounded-lg border border-[#e6d9cc] bg-[#f4ebe1]/50 p-3 text-sm">
						<p class="font-semibold break-words text-[#6f4e37]">{mitra.nama}</p>
						<p class="mt-1 text-xs text-[#8c6b54]">
							Periode saat ini: {formatPeriodeKontrak(mitra.kontrak)}
						</p>
						{#if statusSaatIni}
							<span
								class="mt-2 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold {statusSaatIni ===
								'Aktif'
									? 'border-emerald-200 bg-emerald-50 text-emerald-700'
									: 'border-slate-200 bg-slate-100 text-slate-600'}"
							>
								<span
									class="h-1.5 w-1.5 rounded-full {statusSaatIni === 'Aktif'
										? 'bg-emerald-500'
										: 'bg-slate-400'}"
									aria-hidden="true"
								></span>
								{statusSaatIni}
							</span>
						{/if}
					</div>
				{/if}

				<div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
					<div>
						<label for="perpanjang-mulai" class="mb-1 block text-sm font-medium text-[#6f4e37]">
							Tanggal Mulai Kontrak
						</label>
						<input
							bind:this={mulaiInputEl}
							id="perpanjang-mulai"
							type="date"
							value={formValues.kontrakMulai}
							oninput={(event) => updateField('kontrakMulai', event.currentTarget.value)}
							aria-invalid={errors.kontrakMulai ? 'true' : undefined}
							aria-describedby={errors.kontrakMulai ? 'perpanjang-mulai-error' : undefined}
							class="h-11 w-full rounded-lg border bg-white px-3 text-base text-[#6f4e37] sm:text-sm focus:outline-none focus:ring-2 {errors.kontrakMulai
								? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
								: 'border-[#e6d9cc] focus:border-orange-500 focus:ring-orange-500/30'}"
						/>
						{#if errors.kontrakMulai}
							<p id="perpanjang-mulai-error" class="mt-1 text-xs text-red-600" role="alert">
								{errors.kontrakMulai}
							</p>
						{/if}
					</div>

					<div>
						<label for="perpanjang-berakhir" class="mb-1 block text-sm font-medium text-[#6f4e37]">
							Tanggal Berakhir Kontrak
						</label>
						<input
							id="perpanjang-berakhir"
							type="date"
							value={formValues.kontrakBerakhir}
							oninput={(event) => updateField('kontrakBerakhir', event.currentTarget.value)}
							aria-invalid={errors.kontrakBerakhir ? 'true' : undefined}
							aria-describedby={errors.kontrakBerakhir
								? 'perpanjang-berakhir-error'
								: undefined}
							class="h-11 w-full rounded-lg border bg-white px-3 text-base text-[#6f4e37] sm:text-sm focus:outline-none focus:ring-2 {errors.kontrakBerakhir
								? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
								: 'border-[#e6d9cc] focus:border-orange-500 focus:ring-orange-500/30'}"
						/>
						{#if errors.kontrakBerakhir}
							<p id="perpanjang-berakhir-error" class="mt-1 text-xs text-red-600" role="alert">
								{errors.kontrakBerakhir}
							</p>
						{/if}
					</div>
				</div>

				<p class="rounded-lg border border-[#e6d9cc] bg-white px-3 py-2 text-xs text-[#8c6b54]">
					Status setelah disimpan:
					<span class="font-semibold text-[#6f4e37]">{perkiraanStatus ?? 'Isi tanggal yang valid'}</span>
				</p>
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
					class="min-h-11 w-full rounded-lg bg-orange-500 px-5 text-sm font-semibold text-white transition-colors hover:bg-orange-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 sm:w-auto"
				>
					Simpan Perpanjangan
				</button>
			</div>
		</form>
	</div>
</dialog>
