<script lang="ts">
	import { tick } from 'svelte';
	import { STATUS_ADMIN, STATUS_BADGE_CLASS } from '../../constants.ts';
	import type { StatusAdmin } from '../../constants.ts';

	let {
		status,
		namaAdmin,
		onSave
	}: {
		status: StatusAdmin;
		namaAdmin: string;
		onSave: (status: StatusAdmin) => void;
	} = $props();

	let isEditing = $state(false);
	let draft = $state<StatusAdmin>('Admin');
	let statusMessage = $state('');
	let fieldsetEl = $state<HTMLFieldSetElement>();
	let editButtonEl = $state<HTMLButtonElement>();
	let dialogEl = $state<HTMLDialogElement>();

	async function mulaiEdit() {
		draft = status;
		statusMessage = '';
		isEditing = true;
		await tick();
		fieldsetEl?.querySelector<HTMLInputElement>('input[type="radio"]:checked')?.focus();
	}

	async function selesaiEdit() {
		isEditing = false;
		await tick();
		editButtonEl?.focus();
	}

	async function batal() {
		draft = status;
		await selesaiEdit();
	}

	async function simpan() {
		if (draft === status) {
			await selesaiEdit();
			return;
		}

		dialogEl?.showModal();
	}

	function tutupDialog() {
		dialogEl?.close();
	}

	async function konfirmasiUbah() {
		const statusBaru = draft;
		dialogEl?.close();
		onSave(statusBaru);
		statusMessage = `Status akun berhasil diubah menjadi ${statusBaru}.`;
		await selesaiEdit();
	}

	function handleKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape') {
			event.preventDefault();
			batal();
		}
	}
</script>

{#if isEditing}
	<div class="space-y-3">
		<fieldset bind:this={fieldsetEl} class="min-w-0">
			<legend class="mb-1 block text-sm font-medium text-[#6f4e37]">Status Akun</legend>

			<div class="grid grid-cols-1 gap-2 sm:grid-cols-2">
				{#each STATUS_ADMIN as opsi (opsi)}
					<label
						class="flex min-h-11 cursor-pointer items-center justify-between gap-2 rounded-lg border px-3 py-2 transition-colors focus-within:ring-2 focus-within:ring-orange-500 focus-within:ring-offset-2 {draft ===
						opsi
							? 'border-orange-500 bg-orange-50/60'
							: 'border-[#e6d9cc] bg-white hover:bg-[#f4ebe1]'}"
					>
						<span class="flex min-w-0 items-center gap-2">
							<input
								type="radio"
								name="detail-admin-status"
								value={opsi}
								bind:group={draft}
								onkeydown={handleKeydown}
								class="h-4 w-4 shrink-0 accent-orange-500"
							/>
							<span
								class="inline-flex w-fit max-w-full items-center rounded-full px-2.5 py-1 text-xs font-medium break-words {STATUS_BADGE_CLASS[opsi]}"
							>
								{opsi}
							</span>
						</span>

						{#if draft === opsi}
							<svg
								class="h-4 w-4 shrink-0 text-orange-500"
								fill="none"
								stroke="currentColor"
								viewBox="0 0 24 24"
								aria-hidden="true"
							>
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
							</svg>
						{/if}
					</label>
				{/each}
			</div>
		</fieldset>

		<div class="flex flex-col gap-2 sm:flex-row sm:justify-end">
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
	</div>
{:else}
	<div class="flex items-end gap-2">
		<div class="min-w-0 flex-1">
			<span class="mb-1 block text-sm font-medium text-[#6f4e37]">Status Akun</span>

			<div
				class="flex min-h-11 w-full cursor-default items-center rounded-lg border border-[#e6d9cc] bg-[#f4ebe1]/40 px-3 py-2"
			>
				<span
					class="inline-flex w-fit max-w-full items-center rounded-full px-2.5 py-1 text-xs font-medium break-words {STATUS_BADGE_CLASS[status]}"
				>
					{status}
				</span>
			</div>
		</div>

		<button
			bind:this={editButtonEl}
			type="button"
			onclick={mulaiEdit}
			aria-label="Ubah Status Akun"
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

{#if statusMessage && !isEditing}
	<p role="status" class="mt-1 text-xs text-green-700">{statusMessage}</p>
{/if}

<dialog
	bind:this={dialogEl}
	aria-labelledby="judul-konfirmasi-status-admin"
	onclick={(event) => {
		if (event.target === dialogEl) tutupDialog();
	}}
	class="m-auto max-h-[90dvh] w-[calc(100%_-_2rem)] max-w-md overflow-hidden rounded-xl border border-[#e6d9cc] bg-white p-0 text-[#6f4e37] shadow-2xl backdrop:bg-[#6f4e37]/50 backdrop:backdrop-blur-sm"
>
	<div class="flex max-h-[90dvh] flex-col">
		<div class="flex items-center justify-between border-b border-[#e6d9cc] p-5">
			<h2 id="judul-konfirmasi-status-admin" class="text-lg font-bold text-[#6f4e37]">
				Konfirmasi Ubah Status Akun
			</h2>
			<button
				type="button"
				onclick={tutupDialog}
				aria-label="Tutup"
				class="rounded-lg p-1.5 text-[#6f4e37]/60 transition-colors hover:bg-orange-50 hover:text-orange-600"
			>
				<svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
				</svg>
			</button>
		</div>

		<div class="flex-1 overflow-y-auto p-5">
			<p class="text-sm leading-relaxed text-[#6f4e37]/70">
				Status akun
				<span class="font-semibold text-[#6f4e37]">{namaAdmin}</span>
				akan diubah dari
				<span class="font-semibold text-[#6f4e37]">{status}</span>
				menjadi
				<span class="font-semibold text-[#6f4e37]">{draft}</span>.
				{draft === 'Super Admin'
					? 'Akun ini akan memiliki akses Super Admin.'
					: 'Akun ini tidak lagi memiliki akses Super Admin.'}
			</p>
		</div>

		<div
			class="flex flex-col-reverse gap-2 border-t border-[#e6d9cc] bg-slate-50 p-4 sm:flex-row sm:justify-end"
		>
			<button
				type="button"
				onclick={tutupDialog}
				class="inline-flex min-h-11 w-full items-center justify-center rounded-lg border border-[#e6d9cc] bg-white px-4 text-sm font-medium text-[#6f4e37] transition-colors hover:bg-[#f4ebe1] focus-visible:ring-2 focus-visible:ring-orange-500/40 focus-visible:outline-none sm:w-auto"
			>
				Batal
			</button>
			<button
				type="button"
				onclick={konfirmasiUbah}
				class="inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-orange-500 px-5 text-sm font-semibold text-white transition-colors hover:bg-orange-600 focus-visible:ring-2 focus-visible:ring-orange-500/40 focus-visible:outline-none sm:w-auto"
			>
				Ya, Ubah Status
			</button>
		</div>
	</div>
</dialog>
