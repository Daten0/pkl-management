<script lang="ts">
	import { tick } from 'svelte';
	import { formatKelas } from '#lib/utils/kelas.ts';
	import type { GrupPkl, OpsiPencarianGrup, OpsiSiswaGrup } from '../../types.ts';
	import { saringSiswaUntukProgram } from '../../utils/grup_pkl.ts';
	import GrupPklSearchableSelect from '../grup_pkl_searchable_select.svelte';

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
		onConfirm: (anggotaIds: string[]) => string | null;
		onClose: () => void;
	} = $props();

	let dialogEl = $state<HTMLDialogElement>();
	let selectedAnggotaIds = $state<string[]>([]);
	let selectedSiswaId = $state('');
	let error = $state('');

	let siswaProgram = $derived(
		grup ? saringSiswaUntukProgram(grup.programKeahlian, siswaList) : []
	);
	let anggotaTersedia = $derived(
		siswaProgram.filter((siswa) => !selectedAnggotaIds.includes(siswa.id))
	);
	let opsiAnggota = $derived<OpsiPencarianGrup[]>(
		anggotaTersedia.map((siswa) => {
			const kelas = formatKelas(siswa.kelas);
			return {
				id: siswa.id,
				label: `${siswa.nis} — ${siswa.nama} (${kelas})`,
				teksCari: `${siswa.nama} ${siswa.nis} ${kelas}`
			};
		})
	);
	let anggotaTerpilih = $derived(
		selectedAnggotaIds
			.map((id) => siswaList.find((siswa) => siswa.id === id))
			.filter((siswa): siswa is OpsiSiswaGrup => siswa !== undefined)
	);
	let ketuaAkanDikosongkan = $derived(
		Boolean(grup?.ketuaId) && !selectedAnggotaIds.includes(grup?.ketuaId ?? '')
	);
	let placeholderAnggota = $derived.by(() => {
		if (siswaProgram.length === 0) return 'Tidak ada siswa untuk program ini';
		if (anggotaTersedia.length === 0) return 'Semua siswa program ini sudah dipilih';
		return 'Ketik nama, NIS, atau kelas...';
	});

	$effect(() => {
		if (!dialogEl) return;

		if (open && !dialogEl.open) {
			selectedAnggotaIds = [...(grup?.anggotaIds ?? [])];
			selectedSiswaId = '';
			error = '';
			dialogEl.showModal();
			void tick().then(() =>
				dialogEl?.querySelector<HTMLInputElement>('#edit-anggota-grup-pkl')?.focus()
			);
		} else if (!open && dialogEl.open) {
			dialogEl.close();
		}
	});

	function handleTambahAnggota() {
		const id = selectedSiswaId.trim();
		if (!id || selectedAnggotaIds.includes(id)) return;

		selectedAnggotaIds = [...selectedAnggotaIds, id];
		selectedSiswaId = '';
		error = '';
		void tick().then(() =>
			dialogEl?.querySelector<HTMLInputElement>('#edit-anggota-grup-pkl')?.focus()
		);
	}

	function handleHapusAnggota(siswaId: string) {
		selectedAnggotaIds = selectedAnggotaIds.filter((id) => id !== siswaId);
		error = '';
	}

	function handleSubmit(event: SubmitEvent) {
		event.preventDefault();

		if (selectedAnggotaIds.length === 0) {
			error = 'Pilih minimal satu anggota kelompok.';
			dialogEl?.querySelector<HTMLInputElement>('#edit-anggota-grup-pkl')?.focus();
			return;
		}

		const hasilError = onConfirm([...selectedAnggotaIds]);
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
	aria-labelledby="edit-anggota-grup-pkl-title"
	onclose={onClose}
	onclick={(event) => {
		if (event.target === dialogEl) requestClose();
	}}
	class="m-auto w-[calc(100%_-_2rem)] max-w-3xl max-h-[90dvh] overflow-hidden rounded-xl border border-[#e6d9cc] bg-white p-0 text-[#6f4e37] shadow-2xl backdrop:bg-[#6f4e37]/50 backdrop:backdrop-blur-sm"
>
	<div class="flex max-h-[90dvh] flex-col">
		<div class="flex items-start justify-between gap-3 border-b border-[#e6d9cc] p-4 sm:items-center sm:p-5">
			<div class="min-w-0">
				<h2 id="edit-anggota-grup-pkl-title" class="text-lg font-bold text-[#6f4e37]">
					Ubah Anggota Kelompok
				</h2>
				<p class="mt-1 text-xs text-[#8c6b54] sm:text-sm">
					Kelola anggota kelompok sesuai program keahlian {grup?.programKeahlian ?? ''}.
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
				<fieldset class="min-w-0 rounded-lg border border-[#e6d9cc] p-3 sm:p-4">
					<legend class="px-1 text-sm font-semibold text-[#6f4e37]">Anggota Kelompok</legend>

					<div class="flex flex-col gap-3 sm:flex-row sm:items-end">
						<div class="min-w-0 flex-1">
							<label
								for="edit-anggota-grup-pkl"
								class="mb-1 block text-sm font-medium text-[#6f4e37]"
							>
								Pilih Anggota
							</label>
							{#key `${open}:${selectedAnggotaIds.length}`}
								<GrupPklSearchableSelect
									id="edit-anggota-grup-pkl"
									value={selectedSiswaId}
									opsi={opsiAnggota}
									placeholder={placeholderAnggota}
									disabled={anggotaTersedia.length === 0}
									error={Boolean(error)}
									describedBy={error ? 'edit-anggota-grup-pkl-error' : undefined}
									pesanKosong="Siswa tidak ditemukan."
									onSelect={(id) => {
										selectedSiswaId = id;
									}}
								/>
							{/key}
						</div>

						<button
							type="button"
							onclick={handleTambahAnggota}
							disabled={!selectedSiswaId || anggotaTersedia.length === 0}
							class="inline-flex min-h-11 w-full shrink-0 items-center justify-center rounded-lg border border-orange-300 bg-orange-50 px-4 text-sm font-semibold text-orange-700 transition-colors hover:bg-orange-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
						>
							Tambah Anggota
						</button>
					</div>

					<p class="mt-3 text-xs text-[#8c6b54]">
						Ketik nama atau NIS siswa untuk menyaring, pilih salah satu hasil, lalu tekan
						Tambah Anggota.
					</p>

					{#if ketuaAkanDikosongkan}
						<p
							role="status"
							class="mt-3 rounded-lg border border-orange-200 bg-orange-50 px-3 py-2 text-xs text-[#6f4e37]/80"
						>
							Ketua kelompok akan dikosongkan karena dihapus dari anggota kelompok.
						</p>
					{/if}

					<div class="mt-2 overflow-x-auto rounded-lg border border-[#e6d9cc]">
						<table class="w-full min-w-[760px] text-left text-sm text-[#6f4e37]">
							<caption class="sr-only">Daftar anggota kelompok terpilih</caption>
							<thead class="bg-[#f4ebe1] text-xs text-[#6f4e37]">
								<tr>
									<th scope="col" class="w-12 px-3 py-3 text-center font-semibold">No</th>
									<th scope="col" class="whitespace-nowrap px-3 py-3 font-semibold">NIS</th>
									<th scope="col" class="px-3 py-3 font-semibold">Nama</th>
									<th scope="col" class="whitespace-nowrap px-3 py-3 font-semibold">Kelas</th>
									<th scope="col" class="px-3 py-3 font-semibold">Program Keahlian</th>
									<th scope="col" class="whitespace-nowrap px-3 py-3 text-center font-semibold">
										Status
									</th>
									<th scope="col" class="whitespace-nowrap px-3 py-3 text-center font-semibold">
										Aksi
									</th>
								</tr>
							</thead>
							<tbody class="divide-y divide-[#e6d9cc] bg-white">
								{#if anggotaTerpilih.length === 0}
									<tr>
										<td
											colspan="7"
											class="px-4 py-6 text-center text-sm italic text-[#6f4e37]/60"
										>
											Belum ada anggota dipilih.
										</td>
									</tr>
								{:else}
									{#each anggotaTerpilih as siswa, index (siswa.id)}
										{@const isKetua = grup?.ketuaId === siswa.id}
										<tr class={isKetua ? 'bg-orange-50/70' : ''}>
											<td class="px-3 py-2 text-center tabular-nums text-[#6f4e37]/70">
												{index + 1}
											</td>
											<td class="whitespace-nowrap px-3 py-2 font-mono text-xs text-[#6f4e37]/80">
												{siswa.nis}
											</td>
											<th scope="row" class="min-w-[170px] px-3 py-2 font-medium text-[#6f4e37]">
												{siswa.nama}
											</th>
											<td class="whitespace-nowrap px-3 py-2">{formatKelas(siswa.kelas)}</td>
											<td class="px-3 py-2">{siswa.programKeahlian}</td>
											<td class="px-3 py-2 text-center">
												{#if isKetua}
													<span
														class="inline-flex items-center rounded border border-orange-200 bg-orange-50 px-2 py-1 text-xs font-semibold text-orange-700"
													>
														Ketua
													</span>
												{:else}
													<span
														class="inline-flex items-center rounded border border-[#e6d9cc] bg-[#f4ebe1] px-2 py-1 text-xs font-medium text-[#6f4e37]"
													>
														Member
													</span>
												{/if}
											</td>
											<td class="px-3 py-2 text-center">
												<button
													type="button"
													onclick={() => handleHapusAnggota(siswa.id)}
													aria-label={`Hapus ${siswa.nama} dari anggota kelompok`}
													class="inline-flex min-h-11 items-center justify-center rounded-lg border border-red-200 bg-red-50 px-3 text-xs font-semibold text-red-700 transition-colors hover:bg-red-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2"
												>
													Hapus
												</button>
											</td>
										</tr>
									{/each}
								{/if}
							</tbody>
						</table>
					</div>
				</fieldset>

				{#if error}
					<p
						id="edit-anggota-grup-pkl-error"
						class="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700"
						role="alert"
					>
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
					class="min-h-11 w-full rounded-lg bg-orange-500 px-5 text-sm font-semibold text-white transition-colors hover:bg-orange-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 sm:w-auto"
				>
					Simpan
				</button>
			</div>
		</form>
	</div>
</dialog>
