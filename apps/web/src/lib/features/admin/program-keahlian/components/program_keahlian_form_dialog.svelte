<script lang="ts">
	import { STATUS_PROGRAM } from '../constants.ts';
	import type {
		ProgramKeahlian,
		ProgramKeahlianFormErrors,
		ProgramKeahlianFormField,
		ProgramKeahlianFormValues,
		ProgramKeahlianInput
	} from '../types.ts';
	import {
		createProgramKeahlianFormValues,
		parseProgramKeahlianForm
	} from '../utils/program_keahlian.ts';

	let {
		open,
		program,
		onSave,
		onClose
	}: {
		open: boolean;
		program: ProgramKeahlian | null;
		onSave: (input: ProgramKeahlianInput) => void;
		onClose: () => void;
	} = $props();

	let dialogEl = $state<HTMLDialogElement>();
	let namaInputEl = $state<HTMLInputElement>();
	let formValues = $state<ProgramKeahlianFormValues>(createProgramKeahlianFormValues(null));
	let errors = $state<ProgramKeahlianFormErrors>({});

	const isEdit = $derived(program !== null);

	$effect(() => {
		if (!dialogEl) return;

		if (open && !dialogEl.open) {
			formValues = createProgramKeahlianFormValues(program);
			errors = {};
			dialogEl.showModal();
			namaInputEl?.focus();
		} else if (!open && dialogEl.open) {
			dialogEl.close();
		}
	});

	function updateField<K extends ProgramKeahlianFormField>(field: K, value: ProgramKeahlianFormValues[K]) {
		formValues[field] = value;
		if (errors[field]) {
			const nextErrors = { ...errors };
			delete nextErrors[field];
			errors = nextErrors;
		}
	}

	function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		const result = parseProgramKeahlianForm(formValues);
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
	aria-labelledby="program-form-title"
	onclose={onClose}
	onclick={(event) => {
		if (event.target === dialogEl) requestClose();
	}}
	class="m-auto w-[calc(100%_-_2rem)] max-w-lg max-h-[90dvh] overflow-hidden rounded-xl border border-[#e6d9cc] bg-white p-0 text-[#6f4e37] shadow-2xl backdrop:bg-[#6f4e37]/50 backdrop:backdrop-blur-sm"
>
	<div class="flex max-h-[90dvh] flex-col">
		<div class="flex items-center justify-between border-b border-[#e6d9cc] p-4 sm:p-5">
			<h2 id="program-form-title" class="text-lg font-bold text-[#6f4e37]">
				{isEdit ? 'Edit Program Keahlian' : 'Tambah Program Keahlian'}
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
					<label for="program-nama" class="mb-1 block text-sm font-medium text-[#6f4e37]">
						Nama Program
					</label>
					<input
						bind:this={namaInputEl}
						id="program-nama"
						type="text"
						value={formValues.nama}
						oninput={(event) => updateField('nama', event.currentTarget.value)}
						placeholder="Nama program keahlian"
						autocomplete="off"
						aria-invalid={errors.nama ? 'true' : undefined}
						aria-describedby={errors.nama ? 'program-nama-error' : undefined}
						class="h-11 w-full rounded-lg border bg-white px-3 text-base text-[#6f4e37] placeholder:text-[#6f4e37]/50 sm:text-sm focus:outline-none focus:ring-2 {errors.nama
							? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
							: 'border-[#e6d9cc] focus:border-orange-500 focus:ring-orange-500/30'}"
					/>
					{#if errors.nama}
						<p id="program-nama-error" class="mt-1 text-xs text-red-600" role="alert">
							{errors.nama}
						</p>
					{/if}
				</div>

				<div>
					<label for="program-status" class="mb-1 block text-sm font-medium text-[#6f4e37]">
						Status
					</label>
					<select
						id="program-status"
						value={formValues.status}
						onchange={(event) =>
							updateField('status', event.currentTarget.value as ProgramKeahlianFormValues['status'])}
						aria-invalid={errors.status ? 'true' : undefined}
						aria-describedby={errors.status ? 'program-status-error' : undefined}
						class="h-11 w-full rounded-lg border bg-white px-3 text-base text-[#6f4e37] focus:outline-none sm:text-sm focus:ring-2 {errors.status
							? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
							: 'border-[#e6d9cc] focus:border-orange-500 focus:ring-orange-500/30'}"
					>
						{#each STATUS_PROGRAM as status (status)}
							<option value={status}>{status}</option>
						{/each}
					</select>
					{#if errors.status}
						<p id="program-status-error" class="mt-1 text-xs text-red-600" role="alert">
							{errors.status}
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
					class="min-h-11 w-full rounded-lg bg-orange-500 px-5 text-sm font-semibold text-white transition-colors hover:bg-orange-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 sm:w-auto"
				>
					{isEdit ? 'Simpan Perubahan' : 'Simpan'}
				</button>
			</div>
		</form>
	</div>
</dialog>
