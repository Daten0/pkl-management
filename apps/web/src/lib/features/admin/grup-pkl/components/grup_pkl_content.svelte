<script lang="ts">
	import { goto } from '$app/navigation';
	import { PAGE_SIZE, SEMUA_PROGRAM, SEMUA_STATUS } from '../constants.ts';
	import {
		OPSI_GRUP_PKL,
		grupPklStore,
		hapusGrupPkl,
		pilihGuruPembimbing,
		tambahGrupPkl,
		verifikasiGrupPkl
	} from '../stores/grup_pkl.svelte.ts';
	import type {
		BuatGrupPklInput,
		DialogState,
		FilterProgram,
		FilterStatus,
		GrupPkl
	} from '../types.ts';
	import {
		bisaMengubahGrup,
		filterGrupPkl,
		hitungRingkasanGrupPkl
	} from '../utils/grup_pkl.ts';
	import GrupPklCreateDialog from './grup_pkl_create_dialog.svelte';
	import GrupPklDeleteDialog from './grup_pkl_delete_dialog.svelte';
	import GrupPklGuruDialog from './grup_pkl_guru_dialog.svelte';
	import GrupPklRingkasan from './grup_pkl_ringkasan.svelte';
	import GrupPklTable from './grup_pkl_table.svelte';
	import GrupPklToolbar from './grup_pkl_toolbar.svelte';
	import GrupPklVerifikasiDialog from './grup_pkl_verifikasi_dialog.svelte';

	let grupList = $derived(grupPklStore.daftar);
	let query = $state('');
	let programFilter = $state<FilterProgram>(SEMUA_PROGRAM);
	let statusFilter = $state<FilterStatus>(SEMUA_STATUS);
	let currentPage = $state(1);
	let dialog = $state<DialogState>({ type: 'tutup' });
	let guruDialogGrup = $derived.by(() => {
		const dialogSaatIni = dialog;
		if (dialogSaatIni.type !== 'guru') return null;
		return grupList.find((grup) => grup.id === dialogSaatIni.grupId) ?? null;
	});
	let verifikasiDialogGrup = $derived.by(() => {
		const dialogSaatIni = dialog;
		if (dialogSaatIni.type !== 'verifikasi') return null;
		return grupList.find((grup) => grup.id === dialogSaatIni.grupId) ?? null;
	});

	let filteredGrup = $derived(
		filterGrupPkl(grupList, query, programFilter, statusFilter, OPSI_GRUP_PKL.siswaList)
	);
	let totalItems = $derived(filteredGrup.length);
	let totalPages = $derived(Math.max(1, Math.ceil(totalItems / PAGE_SIZE)));
	let halamanAktif = $derived(Math.min(Math.max(currentPage, 1), totalPages));
	let awalBaris = $derived((halamanAktif - 1) * PAGE_SIZE);
	let pagedGrup = $derived(filteredGrup.slice(awalBaris, awalBaris + PAGE_SIZE));
	let akhirBaris = $derived(Math.min(awalBaris + pagedGrup.length, totalItems));
	let ringkasan = $derived(hitungRingkasanGrupPkl(grupList));

	$effect(() => {
		if (currentPage > totalPages) {
			currentPage = totalPages;
		} else if (currentPage < 1) {
			currentPage = 1;
		}
	});

	function handleQueryChange(value: string) {
		query = value;
		currentPage = 1;
	}

	function handleProgramFilterChange(value: FilterProgram) {
		programFilter = value;
		currentPage = 1;
	}

	function handleStatusFilterChange(value: FilterStatus) {
		statusFilter = value;
		currentPage = 1;
	}

	function handleResetFilter() {
		query = '';
		programFilter = SEMUA_PROGRAM;
		statusFilter = SEMUA_STATUS;
		currentPage = 1;
	}

	function handlePageChange(page: number) {
		currentPage = Math.min(Math.max(page, 1), totalPages);
	}

	function handleDetail(grup: GrupPkl) {
		void goto(`/admin/grup-pkl/${grup.id}`);
	}

	function handlePilihGuru(grup: GrupPkl) {
		if (!bisaMengubahGrup(grup)) return;
		dialog = { type: 'guru', grupId: grup.id };
	}

	function handleVerifikasi(grup: GrupPkl) {
		if (!bisaMengubahGrup(grup)) return;
		dialog = { type: 'verifikasi', grupId: grup.id };
	}

	function handleConfirmGuru(guruId: string): string | null {
		if (dialog.type !== 'guru') return 'Dialog guru pembimbing tidak aktif.';

		const hasil = pilihGuruPembimbing(dialog.grupId, guruId);
		if (!hasil.data) {
			return hasil.error ?? 'Guru pembimbing gagal disimpan.';
		}

		dialog = { type: 'tutup' };
		return null;
	}

	function handleConfirmVerifikasi(): string | null {
		if (dialog.type !== 'verifikasi') return 'Dialog verifikasi tidak aktif.';

		const hasil = verifikasiGrupPkl(dialog.grupId);
		if (!hasil.data) {
			return hasil.error ?? 'Verifikasi grup PKL gagal.';
		}

		dialog = { type: 'tutup' };
		return null;
	}

	function handleOpenCreate() {
		dialog = { type: 'buat' };
	}

	function handleConfirmCreate(input: BuatGrupPklInput) {
		tambahGrupPkl(input);
		handleResetFilter();
		dialog = { type: 'tutup' };
	}

	function handleOpenDelete(grup: GrupPkl) {
		dialog = { type: 'hapus', grup };
	}

	function handleCloseDialog() {
		dialog = { type: 'tutup' };
	}

	function handleConfirmDelete() {
		if (dialog.type !== 'hapus') return;

		hapusGrupPkl(dialog.grup.id);
		dialog = { type: 'tutup' };
	}
</script>

<div class="mx-auto w-full max-w-7xl space-y-6">
	<div>
		<h2 class="text-xl font-bold text-[#6f4e37] sm:text-2xl">Daftar Grup PKL</h2>
		<p class="mt-1 text-sm text-[#8c6b54]">
			Kelola daftar grup PKL siswa beserta status verifikasinya.
		</p>
	</div>

	<GrupPklRingkasan {ringkasan} />

	<section
		class="min-w-0 space-y-4 rounded-xl border border-[#e6d9cc] bg-white p-4 shadow-sm sm:p-5 lg:p-6"
		aria-label="Daftar Grup PKL"
	>
		<GrupPklToolbar
			{query}
			{programFilter}
			{statusFilter}
			onQueryChange={handleQueryChange}
			onProgramFilterChange={handleProgramFilterChange}
			onStatusFilterChange={handleStatusFilterChange}
			onCreate={handleOpenCreate}
		/>

		<GrupPklTable
			rows={pagedGrup}
			allRows={filteredGrup}
			mitraList={OPSI_GRUP_PKL.mitraList}
			siswaList={OPSI_GRUP_PKL.siswaList}
			guruList={OPSI_GRUP_PKL.guruList}
			hasAnyData={grupList.length > 0}
			{totalItems}
			{halamanAktif}
			{totalPages}
			{awalBaris}
			{akhirBaris}
			onPageChange={handlePageChange}
			onDetail={handleDetail}
			onPilihGuru={handlePilihGuru}
			onVerifikasi={handleVerifikasi}
			onDelete={handleOpenDelete}
			onResetFilter={handleResetFilter}
		/>
	</section>

	<GrupPklCreateDialog
		open={dialog.type === 'buat'}
		mitraList={OPSI_GRUP_PKL.mitraList}
		siswaList={OPSI_GRUP_PKL.siswaList}
		guruList={OPSI_GRUP_PKL.guruList}
		onConfirm={handleConfirmCreate}
		onClose={handleCloseDialog}
	/>

	<GrupPklGuruDialog
		open={Boolean(guruDialogGrup)}
		grup={guruDialogGrup}
		mitraList={OPSI_GRUP_PKL.mitraList}
		guruList={OPSI_GRUP_PKL.guruList}
		onConfirm={handleConfirmGuru}
		onClose={handleCloseDialog}
	/>

	<GrupPklVerifikasiDialog
		open={Boolean(verifikasiDialogGrup)}
		grup={verifikasiDialogGrup}
		mitraList={OPSI_GRUP_PKL.mitraList}
		siswaList={OPSI_GRUP_PKL.siswaList}
		guruList={OPSI_GRUP_PKL.guruList}
		onConfirm={handleConfirmVerifikasi}
		onClose={handleCloseDialog}
	/>

	<GrupPklDeleteDialog
		open={dialog.type === 'hapus'}
		grup={dialog.type === 'hapus' ? dialog.grup : null}
		mitraList={OPSI_GRUP_PKL.mitraList}
		onConfirm={handleConfirmDelete}
		onClose={handleCloseDialog}
	/>
</div>
