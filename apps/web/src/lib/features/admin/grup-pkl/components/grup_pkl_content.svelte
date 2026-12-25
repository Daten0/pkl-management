<script lang="ts">
	import { INITIAL_GURU } from '#lib/features/admin/akun-guru/index.ts';
	import { INITIAL_SISWA } from '#lib/features/admin/akun-siswa/index.ts';
	import { INITIAL_MITRA } from '#lib/features/admin/mitra-lokasi/index.ts';
	import {
		INITIAL_GRUP_PKL,
		PAGE_SIZE,
		SEMUA_PROGRAM,
		SEMUA_STATUS
	} from '../constants.ts';
	import type {
		BuatGrupPklInput,
		DialogState,
		FilterProgram,
		FilterStatus,
		GrupPkl
	} from '../types.ts';
	import {
		buatGrupPkl,
		filterGrupPkl,
		hapusGrup,
		hitungRingkasanGrupPkl,
		ubahStatusGrup
	} from '../utils/grup_pkl.ts';
	import GrupPklCreateDialog from './grup_pkl_create_dialog.svelte';
	import GrupPklDeleteDialog from './grup_pkl_delete_dialog.svelte';
	import GrupPklRingkasan from './grup_pkl_ringkasan.svelte';
	import GrupPklTable from './grup_pkl_table.svelte';
	import GrupPklToolbar from './grup_pkl_toolbar.svelte';

	let grupList = $state<GrupPkl[]>(
		INITIAL_GRUP_PKL.map((grup) => ({ ...grup, anggota: [...grup.anggota] }))
	);
	let query = $state('');
	let programFilter = $state<FilterProgram>(SEMUA_PROGRAM);
	let statusFilter = $state<FilterStatus>(SEMUA_STATUS);
	let currentPage = $state(1);
	let dialog = $state<DialogState>({ type: 'tutup' });

	let filteredGrup = $derived(filterGrupPkl(grupList, query, programFilter, statusFilter));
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
		window.location.assign(`/admin/grup-pkl/${grup.id}`);
	}

	function handleVerifikasi(grup: GrupPkl) {
		grupList = ubahStatusGrup(grupList, grup.id, 'Sudah Diverifikasi');
	}

	function handleBatalVerifikasi(grup: GrupPkl) {
		grupList = ubahStatusGrup(grupList, grup.id, 'Belum Diverifikasi');
	}

	function handleOpenCreate() {
		dialog = { type: 'buat' };
	}

	function handleConfirmCreate(input: BuatGrupPklInput) {
		const grupBaru = buatGrupPkl(input, {
			mitraList: INITIAL_MITRA,
			siswaList: INITIAL_SISWA,
			guruList: INITIAL_GURU
		});
		grupList = [grupBaru, ...grupList];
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

		grupList = hapusGrup(grupList, dialog.grup.id);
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
			hasAnyData={grupList.length > 0}
			{totalItems}
			{halamanAktif}
			{totalPages}
			{awalBaris}
			{akhirBaris}
			onPageChange={handlePageChange}
			onDetail={handleDetail}
			onVerifikasi={handleVerifikasi}
			onBatalVerifikasi={handleBatalVerifikasi}
			onDelete={handleOpenDelete}
			onResetFilter={handleResetFilter}
		/>
	</section>

	<GrupPklCreateDialog
		open={dialog.type === 'buat'}
		mitraList={INITIAL_MITRA}
		siswaList={INITIAL_SISWA}
		guruList={INITIAL_GURU}
		onConfirm={handleConfirmCreate}
		onClose={handleCloseDialog}
	/>

	<GrupPklDeleteDialog
		open={dialog.type === 'hapus'}
		grup={dialog.type === 'hapus' ? dialog.grup : null}
		onConfirm={handleConfirmDelete}
		onClose={handleCloseDialog}
	/>
</div>
