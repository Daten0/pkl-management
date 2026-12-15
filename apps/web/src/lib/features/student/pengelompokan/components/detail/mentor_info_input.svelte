<script lang="ts">
	import { tick } from 'svelte';

	let {
		id,
		label,
		type = 'text',
		value,
		onSave
	}: {
		id: string;
		label: string;
		type?: 'text' | 'tel';
		value: string;
		onSave: (value: string) => void;
	} = $props();

	let isEditing = $state(false);
	let draft = $state('');
	let error = $state('');
	let status = $state('');
	let inputEl = $state<HTMLInputElement>();
	let editButtonEl = $state<HTMLButtonElement>();

	const errorId = $derived(`${id}-error`);

	async function mulaiEdit() {
		draft = value;
		error = '';
		status = '';
		isEditing = true;
		await tick();
		inputEl?.focus();
		inputEl?.select();
	}

	async function batal() {
		isEditing = false;
		draft = '';
		error = '';
		await tick();
		editButtonEl?.focus();
	}

	async function simpan() {
		const nilai = draft.trim();

		if (!nilai) {
			error = `${label} wajib diisi.`;
			await tick();
			inputEl?.focus();
			return;
		}

		error = '';

		if (nilai !== value) {
			onSave(nilai);
			status = `${label} berhasil disimpan.`;
		} else {
			status = '';
		}

		isEditing = false;
		await tick();
		editButtonEl?.focus();
	}

	function handleKeydown(event: KeyboardEvent) {
		if (event.key === 'Enter') {
			event.preventDefault();
			simpan();
		} else if (event.key === 'Escape') {
			event.preventDefault();
			batal();
		}
	}
</script>

<div class="flex flex-col gap-1.5">
	{#if isEditing}
		<label for={id} class="text-sm font-medium text-[#6f4e37]/80">{label}</label>
		<input
			bind:this={inputEl}
			{id}
			{type}
			bind:value={draft}
			autocomplete="off"
			inputmode={type === 'tel' ? 'tel' : undefined}
			aria-invalid={error ? 'true' : undefined}
			aria-describedby={error ? errorId : undefined}
			onkeydown={handleKeydown}
			class="min-h-11 w-full rounded-lg border bg-white px-4 text-sm text-[#6f4e37] focus:outline-none focus:ring-1 {error
				? 'border-red-500 focus:border-red-500 focus:ring-red-500'
				: 'border-[#e6d9cc] focus:border-orange-500 focus:ring-orange-500'}"
		/>
	{:else}
		<span class="text-sm font-medium text-[#6f4e37]/80">{label}</span>
		<div class="flex items-center gap-2">
			<div
				class="flex min-h-11 min-w-0 flex-1 items-center rounded-lg border border-[#e6d9cc] bg-white px-4 py-2.5 text-sm text-[#6f4e37]"
			>
				{#if value}
					<span class="break-words">{value}</span>
				{:else}
					<span class="italic text-[#6f4e37]/40">Belum diisi</span>
				{/if}
			</div>
			<button
				bind:this={editButtonEl}
				type="button"
				onclick={mulaiEdit}
				aria-label={`Ubah ${label}`}
				class="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#e6d9cc] bg-white text-[#6f4e37] transition-colors hover:bg-orange-50 hover:text-orange-600 focus-visible:ring-2 focus-visible:ring-orange-500/40 focus-visible:outline-none"
			>
				<svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
					/>
				</svg>
			</button>
		</div>
	{/if}

	{#if isEditing}
		<div class="flex flex-col gap-2 sm:flex-row sm:justify-end">
			<button
				type="button"
				onclick={batal}
				class="inline-flex min-h-11 items-center justify-center rounded-lg border border-[#e6d9cc] bg-white px-4 text-sm font-medium text-[#6f4e37] transition-colors hover:bg-[#f4ebe1] focus-visible:ring-2 focus-visible:ring-orange-500/40 focus-visible:outline-none"
			>
				Batal
			</button>
			<button
				type="button"
				onclick={simpan}
				class="inline-flex min-h-11 items-center justify-center rounded-lg bg-orange-500 px-4 text-sm font-semibold text-white transition-colors hover:bg-orange-600 focus-visible:ring-2 focus-visible:ring-orange-500/40 focus-visible:outline-none"
			>
				Simpan
			</button>
		</div>
	{/if}

	{#if error}
		<p id={errorId} role="alert" class="text-sm text-red-600">{error}</p>
	{/if}

	{#if status && !isEditing}
		<p role="status" class="text-xs text-green-700">{status}</p>
	{/if}
</div>
