<script lang="ts">
	import { PROGRAM_KEAHLIAN } from '../constants.ts';
	import type {
		MitraFormErrors,
		MitraFormField,
		MitraFormValues,
		MitraLokasi,
		MitraLokasiInput
	} from '../types.ts';
	import { createMitraFormValues, parseMitraForm } from '../utils/mitra.ts';

	let {
		open,
		mitra,
		onSave,
		onClose
	}: {
		open: boolean;
		mitra: MitraLokasi | null;
		onSave: (input: MitraLokasiInput) => void;
		onClose: () => void;
	} = $props();

	let dialogEl = $state<HTMLDialogElement>();
	let namaInputEl = $state<HTMLInputElement>();
	let formValues = $state<MitraFormValues>(createMitraFormValues(null));
	let errors = $state<MitraFormErrors>({});

	const isEdit = $derived(mitra !== null);

	$effect(() => {
		if (!dialogEl) return;

		if (open && !dialogEl.open) {
			formValues = createMitraFormValues(mitra);
			errors = {};
			dialogEl.showModal();
			namaInputEl?.focus();
		} else if (!open && dialogEl.open) {
			dialogEl.close();
		}
	});

	function updateField<K extends MitraFormField>(field: K, value: MitraFormValues[K]) {
		formValues[field] = value;
		if (errors[field]) {
			const nextErrors = { ...errors };
			delete nextErrors[field];
			errors = nextErrors;
		}
	}

	function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		const result = parseMitraForm(formValues);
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
	aria-labelledby="mitra-form-title"
	onclose={onClose}
	onclick={(event) => {
		if (event.target === dialogEl) requestClose();
	}}
	class="m-auto w-[calc(100%_-_2rem)] max-w-lg max-h-[90dvh] overflow-hidden rounded-xl border border-[#e6d9cc] bg-white p-0 text-[#6f4e37] shadow-2xl backdrop:bg-[#6f4e37]/50 backdrop:backdrop-blur-sm"
>
	<div class="flex max-h-[90dvh] flex-col">
		<div class="flex items-center justify-between border-b border-[#e6d9cc] p-4 sm:p-5">
			<h2 id="mitra-form-title" class="text-lg font-bold text-[#6f4e37]">
				{isEdit ? 'Edit Mitra' : 'Tambah Mitra'}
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
				<div>
					<label for="mitra-nama" class="mb-1 block text-sm font-medium text-[#6f4e37]">
						Nama Lokasi
					</label>
					<input
						bind:this={namaInputEl}
						id="mitra-nama"
						type="text"
						value={formValues.nama}
						oninput={(event) => updateField('nama', event.currentTarget.value)}
						placeholder="Nama lokasi mitra"
						autocomplete="off"
						aria-invalid={errors.nama ? 'true' : undefined}
						aria-describedby={errors.nama ? 'mitra-nama-error' : undefined}
						class="h-11 w-full rounded-lg border bg-white px-3 text-base text-[#6f4e37] placeholder:text-[#6f4e37]/50 sm:text-sm focus:outline-none focus:ring-2 {errors.nama
							? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
							: 'border-[#e6d9cc] focus:border-orange-500 focus:ring-orange-500/30'}"
					/>
					{#if errors.nama}
						<p id="mitra-nama-error" class="mt-1 text-xs text-red-600" role="alert">
							{errors.nama}
						</p>
					{/if}
				</div>

				<div>
					<label for="mitra-alamat" class="mb-1 block text-sm font-medium text-[#6f4e37]">
						Alamat
					</label>
					<textarea
						id="mitra-alamat"
						rows="3"
						value={formValues.alamat}
						oninput={(event) => updateField('alamat', event.currentTarget.value)}
						placeholder="Alamat lengkap lokasi mitra"
						aria-invalid={errors.alamat ? 'true' : undefined}
						aria-describedby={errors.alamat ? 'mitra-alamat-error' : undefined}
						class="min-h-[88px] w-full rounded-lg border bg-white px-3 py-2 text-base text-[#6f4e37] placeholder:text-[#6f4e37]/50 sm:text-sm focus:outline-none focus:ring-2 {errors.alamat
							? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
							: 'border-[#e6d9cc] focus:border-orange-500 focus:ring-orange-500/30'}"
					></textarea>
					{#if errors.alamat}
						<p id="mitra-alamat-error" class="mt-1 text-xs text-red-600" role="alert">
							{errors.alamat}
						</p>
					{/if}
				</div>

				<div>
					<label for="mitra-program" class="mb-1 block text-sm font-medium text-[#6f4e37]">
						Program Keahlian
					</label>
					<select
						id="mitra-program"
						value={formValues.programKeahlian}
						onchange={(event) =>
							updateField('programKeahlian', event.currentTarget.value as MitraFormValues['programKeahlian'])}
						aria-invalid={errors.programKeahlian ? 'true' : undefined}
						aria-describedby={errors.programKeahlian ? 'mitra-program-error' : undefined}
						class="h-11 w-full rounded-lg border bg-white px-3 text-base text-[#6f4e37] focus:outline-none sm:text-sm focus:ring-2 {errors.programKeahlian
							? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
							: 'border-[#e6d9cc] focus:border-orange-500 focus:ring-orange-500/30'}"
					>
						<option value="" disabled>Pilih program keahlian</option>
						{#each PROGRAM_KEAHLIAN as program (program)}
							<option value={program}>{program}</option>
						{/each}
					</select>
					{#if errors.programKeahlian}
						<p id="mitra-program-error" class="mt-1 text-xs text-red-600" role="alert">
							{errors.programKeahlian}
						</p>
					{/if}
				</div>

				<div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
					<div>
						<label for="mitra-latitude" class="mb-1 block text-sm font-medium text-[#6f4e37]">
							Latitude
						</label>
						<input
							id="mitra-latitude"
							type="number"
							step="any"
							inputmode="decimal"
							value={formValues.latitude}
							oninput={(event) => updateField('latitude', event.currentTarget.value)}
							placeholder="-5.138800"
							aria-invalid={errors.latitude ? 'true' : undefined}
							aria-describedby={errors.latitude ? 'mitra-latitude-error' : undefined}
							class="h-11 w-full rounded-lg border bg-white px-3 text-base text-[#6f4e37] placeholder:text-[#6f4e37]/50 sm:text-sm focus:outline-none focus:ring-2 {errors.latitude
								? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
								: 'border-[#e6d9cc] focus:border-orange-500 focus:ring-orange-500/30'}"
						/>
						{#if errors.latitude}
							<p id="mitra-latitude-error" class="mt-1 text-xs text-red-600" role="alert">
								{errors.latitude}
							</p>
						{/if}
					</div>

					<div>
						<label for="mitra-longitude" class="mb-1 block text-sm font-medium text-[#6f4e37]">
							Longitude
						</label>
						<input
							id="mitra-longitude"
							type="number"
							step="any"
							inputmode="decimal"
							value={formValues.longitude}
							oninput={(event) => updateField('longitude', event.currentTarget.value)}
							placeholder="119.423400"
							aria-invalid={errors.longitude ? 'true' : undefined}
							aria-describedby={errors.longitude ? 'mitra-longitude-error' : undefined}
							class="h-11 w-full rounded-lg border bg-white px-3 text-base text-[#6f4e37] placeholder:text-[#6f4e37]/50 sm:text-sm focus:outline-none focus:ring-2 {errors.longitude
								? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
								: 'border-[#e6d9cc] focus:border-orange-500 focus:ring-orange-500/30'}"
						/>
						{#if errors.longitude}
							<p id="mitra-longitude-error" class="mt-1 text-xs text-red-600" role="alert">
								{errors.longitude}
							</p>
						{/if}
					</div>
				</div>

				<div>
					<label for="mitra-radius" class="mb-1 block text-sm font-medium text-[#6f4e37]">
						Jarak Radius (meter)
					</label>
					<input
						id="mitra-radius"
						type="number"
						step="1"
						min="1"
						inputmode="numeric"
						value={formValues.radiusMeter}
						oninput={(event) => updateField('radiusMeter', event.currentTarget.value)}
						placeholder="100"
						aria-invalid={errors.radiusMeter ? 'true' : undefined}
						aria-describedby={errors.radiusMeter ? 'mitra-radius-error' : undefined}
						class="h-11 w-full rounded-lg border bg-white px-3 text-base text-[#6f4e37] placeholder:text-[#6f4e37]/50 sm:text-sm focus:outline-none focus:ring-2 {errors.radiusMeter
							? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
							: 'border-[#e6d9cc] focus:border-orange-500 focus:ring-orange-500/30'}"
					/>
					{#if errors.radiusMeter}
						<p id="mitra-radius-error" class="mt-1 text-xs text-red-600" role="alert">
							{errors.radiusMeter}
						</p>
					{/if}
				</div>

				<fieldset class="rounded-lg border border-[#e6d9cc] p-3 sm:p-4">
					<legend class="px-1 text-sm font-semibold text-[#6f4e37]">
						Kontrak Kerja Sama (MoU)
					</legend>
					<p class="text-xs text-[#8c6b54]">
						Status Aktif/Non-Aktif dihitung otomatis dari tanggal kontrak.
					</p>

					<div class="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
						<div>
							<label for="mitra-kontrak-mulai" class="mb-1 block text-sm font-medium text-[#6f4e37]">
								Tanggal Mulai Kontrak
							</label>
							<input
								id="mitra-kontrak-mulai"
								type="date"
								value={formValues.kontrakMulai}
								oninput={(event) => updateField('kontrakMulai', event.currentTarget.value)}
								aria-invalid={errors.kontrakMulai ? 'true' : undefined}
								aria-describedby={errors.kontrakMulai ? 'mitra-kontrak-mulai-error' : undefined}
								class="h-11 w-full rounded-lg border bg-white px-3 text-base text-[#6f4e37] sm:text-sm focus:outline-none focus:ring-2 {errors.kontrakMulai
									? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
									: 'border-[#e6d9cc] focus:border-orange-500 focus:ring-orange-500/30'}"
							/>
							{#if errors.kontrakMulai}
								<p id="mitra-kontrak-mulai-error" class="mt-1 text-xs text-red-600" role="alert">
									{errors.kontrakMulai}
								</p>
							{/if}
						</div>

						<div>
							<label for="mitra-kontrak-berakhir" class="mb-1 block text-sm font-medium text-[#6f4e37]">
								Tanggal Berakhir Kontrak
							</label>
							<input
								id="mitra-kontrak-berakhir"
								type="date"
								value={formValues.kontrakBerakhir}
								oninput={(event) => updateField('kontrakBerakhir', event.currentTarget.value)}
								aria-invalid={errors.kontrakBerakhir ? 'true' : undefined}
								aria-describedby={errors.kontrakBerakhir
									? 'mitra-kontrak-berakhir-error'
									: undefined}
								class="h-11 w-full rounded-lg border bg-white px-3 text-base text-[#6f4e37] sm:text-sm focus:outline-none focus:ring-2 {errors.kontrakBerakhir
									? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
									: 'border-[#e6d9cc] focus:border-orange-500 focus:ring-orange-500/30'}"
							/>
							{#if errors.kontrakBerakhir}
								<p id="mitra-kontrak-berakhir-error" class="mt-1 text-xs text-red-600" role="alert">
									{errors.kontrakBerakhir}
								</p>
							{/if}
						</div>
					</div>
				</fieldset>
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
					{isEdit ? 'Simpan Perubahan' : 'Simpan'}
				</button>
			</div>
		</form>
	</div>
</dialog>
