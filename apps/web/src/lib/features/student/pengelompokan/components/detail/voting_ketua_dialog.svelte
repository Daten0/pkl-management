<script lang="ts">
	import { formatKelas } from '#lib/utils/kelas.ts';
	import type { Student } from '../../types.ts';

	let {
		members,
		ketuaNisn,
		onConfirm,
		onClose
	}: {
		members: Student[];
		ketuaNisn: string | null;
		onConfirm: (kandidatNisn: string) => void;
		onClose: () => void;
	} = $props();

	let dialogEl = $state<HTMLDialogElement>();
	let draft = $state('');

	let ketuaSaatIni = $derived(members.find((member) => member.nisn === ketuaNisn) ?? null);
	let pilihanValid = $derived(members.some((member) => member.nisn === draft));

	$effect(() => {
		if (!dialogEl || dialogEl.open) return;

		draft = ketuaNisn && members.some((member) => member.nisn === ketuaNisn) ? ketuaNisn : '';
		dialogEl.showModal();
	});

	function closeDialog() {
		dialogEl?.close();
	}

	function kirimSuara() {
		if (!pilihanValid) return;

		onConfirm(draft);
		dialogEl?.close();
	}
</script>

<dialog
	bind:this={dialogEl}
	aria-labelledby="voting-ketua-title"
	aria-describedby="voting-ketua-desc"
	onclose={onClose}
	onclick={(event) => {
		if (event.target === dialogEl) closeDialog();
	}}
	class="m-auto max-h-[90dvh] w-[calc(100%_-_2rem)] max-w-lg overflow-hidden rounded-xl border border-[#e6d9cc] bg-white p-0 text-[#6f4e37] shadow-2xl backdrop:bg-[#6f4e37]/50 backdrop:backdrop-blur-sm"
>
	<div class="flex max-h-[90dvh] flex-col">
		<div class="flex items-start justify-between gap-3 border-b border-[#e6d9cc] p-4 sm:p-5">
			<div class="min-w-0">
				<h2 id="voting-ketua-title" class="text-lg font-bold text-[#6f4e37]">Voting Ketua</h2>
				<p id="voting-ketua-desc" class="mt-1 text-xs text-[#6f4e37]/70 sm:text-sm">
					{#if ketuaSaatIni}
						Ketua saat ini {ketuaSaatIni.nama}. Pilih anggota untuk mengganti ketua kelompok.
					{:else}
						Pilih satu anggota sebagai ketua kelompok Anda.
					{/if}
				</p>
			</div>
			<button
				type="button"
				onclick={closeDialog}
				aria-label="Tutup dialog voting"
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

		<form
			onsubmit={(event) => {
				event.preventDefault();
				kirimSuara();
			}}
			class="flex min-h-0 flex-1 flex-col"
		>
			<div class="min-h-0 flex-1 overflow-y-auto p-4 sm:p-5">
				{#if members.length === 0}
					<p class="rounded-lg border border-[#e6d9cc] bg-slate-50 p-4 text-sm text-[#6f4e37]/70">
						Belum ada anggota kelompok yang dapat dipilih.
					</p>
				{:else}
					<fieldset>
						<legend class="sr-only">Pilih ketua kelompok</legend>
						<div class="flex flex-col gap-2">
							{#each members as member (member.nisn)}
								{@const dipilih = draft === member.nisn}
								<label
									class="flex min-h-11 cursor-pointer items-start gap-3 rounded-lg border p-3 transition-colors focus-within:ring-2 focus-within:ring-orange-500 focus-within:ring-offset-2 {dipilih
										? 'border-orange-500 bg-orange-50'
										: 'border-[#e6d9cc] bg-white hover:bg-orange-50/50'}"
								>
									<input
										type="radio"
										name="kandidat-ketua"
										value={member.nisn}
										bind:group={draft}
										class="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-orange-500"
									/>
									<span class="min-w-0 flex-1">
										<span class="block break-words text-sm font-semibold text-[#6f4e37]">
											{member.nama}
										</span>
										<span class="mt-0.5 block break-words text-xs text-[#6f4e37]/70">
											{member.nisn} · {formatKelas(member.kelas)}
										</span>
										<span class="block break-words text-xs text-[#6f4e37]/70">
											{member.program}
										</span>
									</span>
								</label>
							{/each}
						</div>
					</fieldset>
				{/if}
			</div>

			<div
				class="flex flex-col-reverse gap-2 border-t border-[#e6d9cc] bg-slate-50 p-4 sm:flex-row sm:justify-end"
			>
				<button
					type="button"
					onclick={closeDialog}
					class="inline-flex min-h-11 w-full items-center justify-center rounded-lg border border-[#e6d9cc] bg-white px-4 text-sm font-medium text-[#6f4e37] shadow-sm transition-colors hover:bg-[#f4ebe1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 sm:w-auto"
				>
					Batal
				</button>
				<button
					type="submit"
					disabled={!pilihanValid}
					class="inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-orange-500 px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-orange-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-orange-300 sm:w-auto"
				>
					{ketuaSaatIni ? 'Simpan Perubahan' : 'Pilih Ketua'}
				</button>
			</div>
		</form>
	</div>
</dialog>
