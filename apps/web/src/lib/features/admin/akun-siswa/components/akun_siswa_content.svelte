<script lang="ts">
	import { goto } from '$app/navigation';
	import { INITIAL_SISWA, PAGE_SIZE, SEMUA_PROGRAM } from '../constants.ts';
	import type { DialogState, FilterProgram, Siswa } from '../types.ts';
	import { filterSiswa } from '../utils/siswa.ts';
	import AkunSiswaDeleteDialog from './akun_siswa_delete_dialog.svelte';
	import AkunSiswaTable from './akun_siswa_table.svelte';
	import AkunSiswaToolbar from './akun_siswa_toolbar.svelte';

	let siswaList = $state<Siswa[]>(INITIAL_SISWA.map((siswa) => ({ ...siswa })));
	let query = $state('');
	let programFilter = $state<FilterProgram>(SEMUA_PROGRAM);
	let currentPage = $state(1);
	let dialog = $state<DialogState>({ type: 'tutup' });

	let filteredSiswa = $derived(filterSiswa(siswaList, query, programFilter));
	let totalItems = $derived(filteredSiswa.length);
	let totalPages = $derived(Math.max(1, Math.ceil(totalItems / PAGE_SIZE)));
	let halamanAktif = $derived(Math.min(Math.max(currentPage, 1), totalPages));
	let awalBaris = $derived((halamanAktif - 1) * PAGE_SIZE);
	let pagedSiswa = $derived(filteredSiswa.slice(awalBaris, awalBaris + PAGE_SIZE));
	let akhirBaris = $derived(Math.min(awalBaris + pagedSiswa.length, totalItems));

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

	function handleResetFilter() {
		query = '';
		programFilter = SEMUA_PROGRAM;
		currentPage = 1;
	}

	function handlePageChange(page: number) {
		currentPage = Math.min(Math.max(page, 1), totalPages);
	}

	function handleDetail(siswa: Siswa) {
		void goto(`/admin/akun-siswa/${siswa.id}`);
	}

	function handleOpenDelete(siswa: Siswa) {
		dialog = { type: 'hapus', siswa };
	}

	function handleCloseDialog() {
		dialog = { type: 'tutup' };
	}

	function handleConfirmDelete() {
		if (dialog.type !== 'hapus') return;

		const deletedId = dialog.siswa.id;
		siswaList = siswaList.filter((siswa) => siswa.id !== deletedId);
		dialog = { type: 'tutup' };
	}
</script>

<div class="mx-auto w-full max-w-7xl space-y-6">
	<div>
		<h2 class="text-xl font-bold text-[#6f4e37] sm:text-2xl">Data Siswa</h2>
		<p class="mt-1 text-sm text-[#8c6b54]">
			Kelola akun siswa yang terdaftar untuk kegiatan PKL.
		</p>
	</div>

	<section
		class="min-w-0 space-y-4 rounded-xl border border-[#e6d9cc] bg-white p-4 shadow-sm sm:p-5 lg:p-6"
		aria-label="Data Siswa"
	>
		<AkunSiswaToolbar
			{query}
			{programFilter}
			onQueryChange={handleQueryChange}
			onProgramFilterChange={handleProgramFilterChange}
		/>

		<AkunSiswaTable
			rows={pagedSiswa}
			allRows={filteredSiswa}
			hasAnyData={siswaList.length > 0}
			{totalItems}
			{halamanAktif}
			{totalPages}
			{awalBaris}
			{akhirBaris}
			onPageChange={handlePageChange}
			onDetail={handleDetail}
			onDelete={handleOpenDelete}
			onResetFilter={handleResetFilter}
		/>
	</section>

	<AkunSiswaDeleteDialog
		open={dialog.type === 'hapus'}
		siswa={dialog.type === 'hapus' ? dialog.siswa : null}
		onConfirm={handleConfirmDelete}
		onClose={handleCloseDialog}
	/>
</div>
