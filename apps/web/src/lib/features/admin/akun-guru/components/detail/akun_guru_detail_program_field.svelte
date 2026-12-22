<script lang="ts">
	import { tick } from 'svelte';
	import { PROGRAM_KEAHLIAN } from '../../constants.ts';
	import type { ProgramKeahlian } from '../../constants.ts';
	import { toggleProgramKeahlian } from '../../utils/guru.ts';

	let {
		programs,
		onSave
	}: {
		programs: readonly ProgramKeahlian[];
		onSave: (programs: ProgramKeahlian[]) => void;
	} = $props();

	let isEditing = $state(false);
	let draft = $state<ProgramKeahlian[]>([]);
	let error = $state('');
	let status = $state('');
	let chipsEl = $state<HTMLDivElement>();
	let editButtonEl = $state<HTMLButtonElement>();

	const MIN_PROGRAM_ERROR = 'Guru wajib mengampu minimal satu program keahlian.';

	async function mulaiEdit() {
		draft = [...programs];
		error = '';
		status = '';
		isEditing = true;
		await tick();
		fokusChipPertama();
	}

	async function batal() {
		isEditing = false;
		draft = [];
		error = '';
		await tick();
		editButtonEl?.focus();
	}

	function toggle(program: ProgramKeahlian) {
		draft = toggleProgramKeahlian(draft, program);
		error = '';
	}

	function fokusChipPertama() {
		chipsEl?.querySelector<HTMLButtonElement>('button')?.focus();
	}

	async function simpan() {
		if (draft.length === 0) {
			error = MIN_PROGRAM_ERROR;
			await tick();
			fokusChipPertama();
			return;
		}

		const sama =
			draft.length === programs.length && programs.every((program) => draft.includes(program));

		if (!sama) {
			onSave([...draft]);
			status = 'Program keahlian berhasil disimpan.';
		} else {
			status = '';
		}

		error = '';
		isEditing = false;
		await tick();
		editButtonEl?.focus();
	}

	function handleKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape') {
			event.preventDefault();
			batal();
		}
	}
</script>

<div>
	<span class="mb-1 block text-sm font-medium text-[#6f4e37]">Program Keahlian</span>

	{#if isEditing}
		<div class="flex flex-col gap-3">
			<div
				bind:this={chipsEl}
				class="flex min-w-0 flex-wrap gap-2"
				aria-describedby={error ? 'detail-guru-program-error' : undefined}
			>
				{#each PROGRAM_KEAHLIAN as program (program)}
					{@const terpilih = draft.includes(program)}
					<button
						type="button"
						aria-pressed={terpilih}
						onclick={() => toggle(program)}
						onkeydown={handleKeydown}
						class="inline-flex min-h-11 w-fit max-w-full items-center gap-1.5 rounded-full border px-3.5 py-2 text-left text-sm font-medium break-words transition-colors focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 focus-visible:outline-none {terpilih
							? 'border-orange-500 bg-orange-500 text-white'
							: 'border-[#e6d9cc] bg-white text-[#6f4e37] hover:bg-[#f4ebe1]'}"
					>
						{#if terpilih}
							<svg
								class="h-4 w-4 shrink-0"
								fill="none"
								stroke="currentColor"
								viewBox="0 0 24 24"
								aria-hidden="true"
							>
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
							</svg>
						{/if}
						<span class="min-w-0">{program}</span>
					</button>
				{/each}
			</div>

			<div class="flex gap-2">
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
		</div>
	{:else}
		<div class="flex items-start justify-between gap-2">
			<div class="flex min-w-0 flex-wrap gap-1.5">
				{#each programs as program (program)}
					<span
						class="inline-flex w-fit max-w-full items-center rounded-full bg-[#f4ebe1] px-2.5 py-1 text-xs font-medium break-words text-[#6f4e37]"
					>
						{program}
					</span>
				{/each}
			</div>

			<button
				bind:this={editButtonEl}
				type="button"
				onclick={mulaiEdit}
				aria-label="Ubah Program Keahlian"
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
</div>

{#if error}
	<p id="detail-guru-program-error" role="alert" class="mt-1 text-sm text-red-600">{error}</p>
{/if}

{#if status && !isEditing}
	<p role="status" class="mt-1 text-xs text-green-700">{status}</p>
{/if}
