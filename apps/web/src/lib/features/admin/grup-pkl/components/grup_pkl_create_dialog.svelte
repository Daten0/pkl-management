<script lang="ts">
	import { formatKelas } from '#lib/utils/kelas.ts';
	import { PROGRAM_KEAHLIAN } from '../constants.ts';
	import type { ProgramKeahlian } from '../constants.ts';
	import type {
		BuatGrupPklInput,
		GrupPklFormErrors,
		GrupPklFormField,
		GrupPklFormValues,
		OpsiGuruGrup,
		OpsiMitraGrup,
		OpsiPencarianGrup,
		OpsiSiswaGrup
	} from '../types.ts';
	import {
		createGrupPklFormValues,
		hapusAnggotaGrup,
		parseBuatGrupPklForm,
		saringOpsiGrupPerProgram,
		tambahAnggotaGrup
	} from '../utils/grup_pkl.ts';
	import GrupPklSearchableSelect from './grup_pkl_searchable_select.svelte';

	let {
		open,
		mitraList,
		siswaList,
		guruList,
		onConfirm,
		onClose
	}: {
		open: boolean;
		mitraList: readonly OpsiMitraGrup[];
		siswaList: readonly OpsiSiswaGrup[];
		guruList: readonly OpsiGuruGrup[];
		onConfirm: (input: BuatGrupPklInput) => void;
		onClose: () => void;
	} = $props();

	let dialogEl = $state<HTMLDialogElement>();
	let programSelectEl = $state<HTMLSelectElement>();
	let tanggalMasukInputEl = $state<HTMLInputElement>();
	let tanggalSelesaiInputEl = $state<HTMLInputElement>();
	let guruSelectEl = $state<HTMLSelectElement>();
	let formValues = $state<GrupPklFormValues>(createGrupPklFormValues());
	let errors = $state<GrupPklFormErrors>({});
	let selectedAnggotaId = $state('');

	let opsiTersaring = $derived(
		saringOpsiGrupPerProgram(
			{ mitraList, siswaList, guruList },
			formValues.programKeahlian
		)
	);
	let opsiMitra = $derived<OpsiPencarianGrup[]>(
		opsiTersaring.mitraList.map((mitra) => ({
			id: mitra.id,
			label: mitra.nama,
			teksCari: mitra.nama
		}))
	);
	let anggotaTersedia = $derived(
		opsiTersaring.siswaList.filter((siswa) => !formValues.anggotaIds.includes(siswa.id))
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
	let opsiGuru = $derived(opsiTersaring.guruList);
	let anggotaTerpilih = $derived(
		formValues.anggotaIds
			.map((id) => siswaList.find((siswa) => siswa.id === id))
			.filter((siswa): siswa is OpsiSiswaGrup => siswa !== undefined)
	);
	let placeholderMitra = $derived(
		formValues.programKeahlian
			? 'Ketik nama lokasi PKL...'
			: 'Pilih program keahlian terlebih dahulu'
	);
	let placeholderAnggota = $derived.by(() => {
		if (!formValues.programKeahlian) return 'Pilih program keahlian terlebih dahulu';
		if (opsiTersaring.siswaList.length === 0) return 'Tidak ada siswa untuk program ini';
		if (anggotaTersedia.length === 0) return 'Semua siswa program ini sudah dipilih';
		return 'Ketik nama, NIS, atau kelas...';
	});
	let deskripsiAnggota = $derived.by(() => {
		const ids: string[] = [];
		if (errors.anggotaIds) ids.push('buat-grup-pkl-anggota-error');
		if (errors.ketuaId) ids.push('buat-grup-pkl-ketua-error');
		return ids.length > 0 ? ids.join(' ') : undefined;
	});

	$effect(() => {
		if (!dialogEl) return;

		if (open && !dialogEl.open) {
			formValues = createGrupPklFormValues();
			errors = {};
			selectedAnggotaId = '';
			dialogEl.showModal();
			programSelectEl?.focus();
		} else if (!open && dialogEl.open) {
			dialogEl.close();
		}
	});

	function clearError(field: GrupPklFormField) {
		if (!errors[field]) return;

		const nextErrors = { ...errors };
		delete nextErrors[field];
		errors = nextErrors;
	}

	function updateField<K extends GrupPklFormField>(field: K, value: GrupPklFormValues[K]) {
		formValues = { ...formValues, [field]: value };
		clearError(field);
	}

	function handleProgramChange(value: ProgramKeahlian | '') {
		formValues = {
			...createGrupPklFormValues(),
			programKeahlian: value,
			tanggalMasuk: formValues.tanggalMasuk,
			tanggalSelesai: formValues.tanggalSelesai
		};
		errors = {};
		selectedAnggotaId = '';
	}

	function handleTambahAnggota() {
		if (!selectedAnggotaId) return;

		formValues = tambahAnggotaGrup(formValues, selectedAnggotaId);
		selectedAnggotaId = '';
		clearError('anggotaIds');
	}

	function handleHapusAnggota(siswaId: string) {
		formValues = hapusAnggotaGrup(formValues, siswaId);
		clearError('anggotaIds');
		clearError('ketuaId');
	}

	function handleReset() {
		formValues = createGrupPklFormValues();
		errors = {};
		selectedAnggotaId = '';
		programSelectEl?.focus();
	}

	function fokusFieldPertama(nextErrors: GrupPklFormErrors) {
		const urutan: GrupPklFormField[] = [
			'programKeahlian',
			'mitraId',
			'tanggalMasuk',
			'tanggalSelesai',
			'anggotaIds',
			'ketuaId',
			'guruId'
		];

		for (const field of urutan) {
			if (!nextErrors[field]) continue;

			switch (field) {
				case 'programKeahlian':
					programSelectEl?.focus();
					return;
				case 'mitraId':
					dialogEl?.querySelector<HTMLInputElement>('#buat-grup-pkl-lokasi')?.focus();
					return;
				case 'tanggalMasuk':
					tanggalMasukInputEl?.focus();
					return;
				case 'tanggalSelesai':
					tanggalSelesaiInputEl?.focus();
					return;
				case 'anggotaIds':
					dialogEl
						?.querySelector<HTMLInputElement>('#buat-grup-pkl-pilih-anggota')
						?.focus();
					return;
				case 'ketuaId': {
					const radio = dialogEl?.querySelector<HTMLInputElement>(
						'input[name="grup-pkl-ketua"]'
					);
					(radio ?? dialogEl?.querySelector<HTMLInputElement>('#buat-grup-pkl-pilih-anggota'))?.focus();
					return;
				}
				case 'guruId':
					guruSelectEl?.focus();
					return;
			}
		}
	}

	function handleSubmit(event: SubmitEvent) {
		event.preventDefault();

		const result = parseBuatGrupPklForm(formValues, { mitraList, siswaList, guruList });
		errors = result.errors;

		if (!result.data) {
			fokusFieldPertama(result.errors);
			return;
		}

		onConfirm(result.data);
	}

	function requestClose() {
		dialogEl?.close();
	}
</script>

<dialog
	bind:this={dialogEl}
	aria-labelledby="buat-grup-pkl-title"
	aria-describedby="buat-grup-pkl-deskripsi"
	onclose={onClose}
	onclick={(event) => {
		if (event.target === dialogEl) requestClose();
	}}
	class="m-auto w-[calc(100%_-_2rem)] max-w-4xl max-h-[90dvh] overflow-hidden rounded-xl border border-[#e6d9cc] bg-white p-0 text-[#6f4e37] shadow-2xl backdrop:bg-[#6f4e37]/50 backdrop:backdrop-blur-sm"
>
	<div class="flex max-h-[90dvh] flex-col">
		<div
			class="flex items-start justify-between gap-3 border-b border-[#e6d9cc] p-4 sm:items-center sm:p-5"
		>
			<div class="min-w-0">
				<h2 id="buat-grup-pkl-title" class="text-lg font-bold text-[#6f4e37] sm:text-xl">
					Buat Grup PKL
				</h2>
				<p id="buat-grup-pkl-deskripsi" class="mt-1 text-xs text-[#8c6b54] sm:text-sm">
					Pilih program keahlian, lalu lengkapi lokasi, periode, anggota, ketua, dan guru
					pembimbing PKL.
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
				<div>
					<label
						for="buat-grup-pkl-program"
						class="mb-1 block text-sm font-medium text-[#6f4e37]"
					>
						Program Keahlian
					</label>
					<select
						bind:this={programSelectEl}
						id="buat-grup-pkl-program"
						value={formValues.programKeahlian}
						onchange={(event) =>
							handleProgramChange(
								(event.currentTarget as HTMLSelectElement).value as ProgramKeahlian | ''
							)}
						aria-invalid={errors.programKeahlian ? 'true' : undefined}
						aria-describedby={errors.programKeahlian
							? 'buat-grup-pkl-program-error'
							: 'buat-grup-pkl-program-bantuan'}
						class="h-11 w-full rounded-lg border bg-white px-3 text-base text-[#6f4e37] focus:outline-none focus:ring-2 sm:text-sm {errors.programKeahlian
							? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
							: 'border-[#e6d9cc] focus:border-orange-500 focus:ring-orange-500/30'}"
					>
						<option value="" disabled>Pilih program keahlian</option>
						{#each PROGRAM_KEAHLIAN as program (program)}
							<option value={program}>{program}</option>
						{/each}
					</select>
					{#if errors.programKeahlian}
						<p id="buat-grup-pkl-program-error" class="mt-1 text-xs text-red-600" role="alert">
							{errors.programKeahlian}
						</p>
					{:else}
						<p id="buat-grup-pkl-program-bantuan" class="mt-1 text-xs text-[#8c6b54]">
							Program keahlian menentukan pilihan lokasi PKL, anggota kelompok, dan guru
							pembimbing.
						</p>
					{/if}
				</div>

				<div>
					<label for="buat-grup-pkl-lokasi" class="mb-1 block text-sm font-medium text-[#6f4e37]">
						Lokasi PKL
					</label>
					{#key formValues.programKeahlian}
						<GrupPklSearchableSelect
							id="buat-grup-pkl-lokasi"
							value={formValues.mitraId}
							opsi={opsiMitra}
							placeholder={placeholderMitra}
							disabled={!formValues.programKeahlian}
							error={Boolean(errors.mitraId)}
							describedBy={errors.mitraId
								? 'buat-grup-pkl-lokasi-error'
								: 'buat-grup-pkl-lokasi-bantuan'}
							pesanKosong="Lokasi PKL tidak ditemukan."
							onSelect={(id) => updateField('mitraId', id)}
						/>
					{/key}
					{#if errors.mitraId}
						<p id="buat-grup-pkl-lokasi-error" class="mt-1 text-xs text-red-600" role="alert">
							{errors.mitraId}
						</p>
					{:else if !formValues.programKeahlian}
						<p id="buat-grup-pkl-lokasi-bantuan" class="mt-1 text-xs text-[#8c6b54]">
							Pilih program keahlian terlebih dahulu untuk melihat pilihan lokasi PKL.
						</p>
					{:else}
						<p id="buat-grup-pkl-lokasi-bantuan" class="mt-1 text-xs text-[#8c6b54]">
							Ketik nama lokasi untuk menyaring pilihan, lalu pilih salah satu hasil.
						</p>
					{/if}
				</div>

				<div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
					<div class="min-w-0">
						<label
							for="buat-grup-pkl-tanggal-masuk"
							class="mb-1 block text-sm font-medium text-[#6f4e37]"
						>
							Tanggal Masuk PKL
						</label>
						<input
							bind:this={tanggalMasukInputEl}
							id="buat-grup-pkl-tanggal-masuk"
							type="date"
							value={formValues.tanggalMasuk}
							oninput={(event) =>
								updateField('tanggalMasuk', (event.currentTarget as HTMLInputElement).value)}
							aria-invalid={errors.tanggalMasuk ? 'true' : undefined}
							aria-describedby={errors.tanggalMasuk ? 'buat-grup-pkl-tanggal-masuk-error' : undefined}
							class="h-11 w-full rounded-lg border bg-white px-3 text-base text-[#6f4e37] focus:outline-none focus:ring-2 sm:text-sm {errors.tanggalMasuk
								? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
								: 'border-[#e6d9cc] focus:border-orange-500 focus:ring-orange-500/30'}"
						/>
						{#if errors.tanggalMasuk}
							<p id="buat-grup-pkl-tanggal-masuk-error" class="mt-1 text-xs text-red-600" role="alert">
								{errors.tanggalMasuk}
							</p>
						{/if}
					</div>

					<div class="min-w-0">
						<label
							for="buat-grup-pkl-tanggal-selesai"
							class="mb-1 block text-sm font-medium text-[#6f4e37]"
						>
							Tanggal Selesai PKL
						</label>
						<input
							bind:this={tanggalSelesaiInputEl}
							id="buat-grup-pkl-tanggal-selesai"
							type="date"
							value={formValues.tanggalSelesai}
							min={formValues.tanggalMasuk || undefined}
							oninput={(event) =>
								updateField('tanggalSelesai', (event.currentTarget as HTMLInputElement).value)}
							aria-invalid={errors.tanggalSelesai ? 'true' : undefined}
							aria-describedby={errors.tanggalSelesai
								? 'buat-grup-pkl-tanggal-selesai-error'
								: undefined}
							class="h-11 w-full rounded-lg border bg-white px-3 text-base text-[#6f4e37] focus:outline-none focus:ring-2 sm:text-sm {errors.tanggalSelesai
								? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
								: 'border-[#e6d9cc] focus:border-orange-500 focus:ring-orange-500/30'}"
						/>
						{#if errors.tanggalSelesai}
							<p
								id="buat-grup-pkl-tanggal-selesai-error"
								class="mt-1 text-xs text-red-600"
								role="alert"
							>
								{errors.tanggalSelesai}
							</p>
						{/if}
					</div>
				</div>

				<fieldset
					class="min-w-0 rounded-lg border border-[#e6d9cc] p-3 sm:p-4"
					aria-describedby={deskripsiAnggota}
				>
					<legend class="px-1 text-sm font-semibold text-[#6f4e37]">Anggota Kelompok</legend>

					<div class="flex flex-col gap-3 sm:flex-row sm:items-end">
						<div class="min-w-0 flex-1">
							<label
								for="buat-grup-pkl-pilih-anggota"
								class="mb-1 block text-sm font-medium text-[#6f4e37]"
							>
								Pilih Anggota
							</label>
							{#key `${formValues.programKeahlian}:${formValues.anggotaIds.length}`}
								<GrupPklSearchableSelect
									id="buat-grup-pkl-pilih-anggota"
									value={selectedAnggotaId}
									opsi={opsiAnggota}
									placeholder={placeholderAnggota}
									disabled={!formValues.programKeahlian || anggotaTersedia.length === 0}
									pesanKosong="Siswa tidak ditemukan."
									onSelect={(id) => {
										selectedAnggotaId = id;
									}}
								/>
							{/key}
						</div>

						<button
							type="button"
							onclick={handleTambahAnggota}
							disabled={!selectedAnggotaId || anggotaTersedia.length === 0}
							class="inline-flex min-h-11 w-full shrink-0 items-center justify-center rounded-lg border border-orange-300 bg-orange-50 px-4 text-sm font-semibold text-orange-700 transition-colors hover:bg-orange-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
						>
							Tambah Anggota
						</button>
					</div>

					<p class="mt-3 text-xs text-[#8c6b54]">
						Ketik nama atau NIS siswa untuk menyaring, pilih salah satu hasil, lalu tekan
						Tambah Anggota. Setelah itu pilih satu anggota sebagai ketua kelompok pada kolom
						Ketua.
					</p>

					<div class="mt-2 overflow-x-auto rounded-lg border border-[#e6d9cc]">
						<table class="w-full min-w-[760px] text-left text-sm text-[#6f4e37]">
							<caption class="sr-only">
								Daftar anggota kelompok terpilih dan pilihan ketua kelompok
							</caption>
							<thead class="bg-[#f4ebe1] text-xs text-[#6f4e37]">
								<tr>
									<th scope="col" class="w-12 px-3 py-3 text-center font-semibold">No</th>
									<th scope="col" class="whitespace-nowrap px-3 py-3 font-semibold">NIS</th>
									<th scope="col" class="px-3 py-3 font-semibold">Nama</th>
									<th scope="col" class="whitespace-nowrap px-3 py-3 font-semibold">Kelas</th>
									<th scope="col" class="px-3 py-3 font-semibold">Program Keahlian</th>
									<th scope="col" class="whitespace-nowrap px-3 py-3 text-center font-semibold">
										Ketua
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
										{@const isKetua = formValues.ketuaId === siswa.id}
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
												<label
													class="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-lg transition-colors hover:bg-orange-100/60"
												>
													<input
														type="radio"
														name="grup-pkl-ketua"
														value={siswa.id}
														checked={isKetua}
														onchange={() => updateField('ketuaId', siswa.id)}
														aria-label={`Jadikan ${siswa.nama} ketua kelompok`}
														aria-describedby={errors.ketuaId
															? 'buat-grup-pkl-ketua-error'
															: undefined}
														class="h-5 w-5 cursor-pointer accent-orange-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2"
													/>
												</label>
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

					{#if errors.anggotaIds}
						<p id="buat-grup-pkl-anggota-error" class="mt-2 text-xs text-red-600" role="alert">
							{errors.anggotaIds}
						</p>
					{/if}
					{#if errors.ketuaId}
						<p id="buat-grup-pkl-ketua-error" class="mt-2 text-xs text-red-600" role="alert">
							{errors.ketuaId}
						</p>
					{/if}
				</fieldset>

				<div>
					<label for="buat-grup-pkl-guru" class="mb-1 block text-sm font-medium text-[#6f4e37]">
						Guru Pembimbing
					</label>
					<select
						bind:this={guruSelectEl}
						id="buat-grup-pkl-guru"
						value={formValues.guruId}
						disabled={!formValues.programKeahlian || opsiGuru.length === 0}
						onchange={(event) => updateField('guruId', (event.currentTarget as HTMLSelectElement).value)}
						aria-invalid={errors.guruId ? 'true' : undefined}
						aria-describedby={errors.guruId ? 'buat-grup-pkl-guru-error' : undefined}
						class="h-11 w-full rounded-lg border bg-white px-3 text-base text-[#6f4e37] focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-[#6f4e37]/50 sm:text-sm {errors.guruId
							? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
							: 'border-[#e6d9cc] focus:border-orange-500 focus:ring-orange-500/30'}"
					>
						<option value="" disabled>
							{#if !formValues.programKeahlian}
								Pilih program keahlian terlebih dahulu
							{:else if opsiGuru.length === 0}
								Tidak ada guru pembimbing untuk program ini
							{:else}
								Pilih guru pembimbing
							{/if}
						</option>
						{#each opsiGuru as guru (guru.id)}
							<option value={guru.id}>{guru.nama} — NIP {guru.nip}</option>
						{/each}
					</select>
					{#if errors.guruId}
						<p id="buat-grup-pkl-guru-error" class="mt-1 text-xs text-red-600" role="alert">
							{errors.guruId}
						</p>
					{/if}
				</div>

				<p class="rounded-lg border border-orange-200 bg-orange-50 px-3 py-2 text-xs text-[#6f4e37]/80">
					Grup yang dikonfirmasi akan masuk daftar dengan status
					<span class="font-semibold text-red-700">Belum Diverifikasi</span>.
				</p>
			</div>

			<div
				class="flex flex-col-reverse gap-2 border-t border-[#e6d9cc] bg-slate-50 p-4 sm:flex-row sm:justify-end"
			>
				<button
					type="button"
					onclick={handleReset}
					class="min-h-11 w-full rounded-lg border border-[#e6d9cc] bg-white px-4 text-sm font-medium text-[#6f4e37] transition-colors hover:bg-[#f4ebe1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 sm:w-auto"
				>
					Reset Semua
				</button>
				<button
					type="submit"
					class="min-h-11 w-full rounded-lg bg-orange-500 px-5 text-sm font-semibold text-white transition-colors hover:bg-orange-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 sm:w-auto"
				>
					Konfirmasi
				</button>
			</div>
		</form>
	</div>
</dialog>
