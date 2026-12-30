<script lang="ts">
	import { goto } from '$app/navigation';
	import { INITIAL_GURU, PAGE_SIZE, SEMUA_PROGRAM } from '../constants.ts';
	import type { DialogState, FilterProgram, Guru } from '../types.ts';
	import { filterGuru } from '../utils/guru.ts';
	import AkunGuruDeleteDialog from './akun_guru_delete_dialog.svelte';
	import AkunGuruTable from './akun_guru_table.svelte';
	import AkunGuruToolbar from './akun_guru_toolbar.svelte';

	let guruList = $state<Guru[]>(INITIAL_GURU.map((guru) => ({ ...guru })));
	let query = $state('');
	let programFilter = $state<FilterProgram>(SEMUA_PROGRAM);
	let currentPage = $state(1);
	let dialog = $state<DialogState>({ type: 'tutup' });

	let filteredGuru = $derived(filterGuru(guruList, query, programFilter));
	let totalItems = $derived(filteredGuru.length);
	let totalPages = $derived(Math.max(1, Math.ceil(totalItems / PAGE_SIZE)));
	let halamanAktif = $derived(Math.min(Math.max(currentPage, 1), totalPages));
	let awalBaris = $derived((halamanAktif - 1) * PAGE_SIZE);
	let pagedGuru = $derived(filteredGuru.slice(awalBaris, awalBaris + PAGE_SIZE));
	let akhirBaris = $derived(Math.min(awalBaris + pagedGuru.length, totalItems));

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

	function handleDetail(guru: Guru) {
		void goto(`/admin/akun-guru/${guru.id}`);
	}

	function handleOpenDelete(guru: Guru) {
		dialog = { type: 'hapus', guru };
	}

	function handleCloseDialog() {
		dialog = { type: 'tutup' };
	}

	function handleConfirmDelete() {
		if (dialog.type !== 'hapus') return;

		const deletedId = dialog.guru.id;
		guruList = guruList.filter((guru) => guru.id !== deletedId);
		dialog = { type: 'tutup' };
	}
</script>

<div class="mx-auto w-full max-w-7xl space-y-6">
	<div>
		<h2 class="text-xl font-bold text-[#6f4e37] sm:text-2xl">Data Guru</h2>
		<p class="mt-1 text-sm text-[#8c6b54]">
			Kelola data guru yang terdaftar untuk kegiatan PKL.
		</p>
	</div>

	<section
		class="min-w-0 space-y-4 rounded-xl border border-[#e6d9cc] bg-white p-4 shadow-sm sm:p-5 lg:p-6"
		aria-label="Data Guru"
	>
		<AkunGuruToolbar
			{query}
			{programFilter}
			onQueryChange={handleQueryChange}
			onProgramFilterChange={handleProgramFilterChange}
		/>

		<AkunGuruTable
			rows={pagedGuru}
			allRows={filteredGuru}
			hasAnyData={guruList.length > 0}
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

	<AkunGuruDeleteDialog
		open={dialog.type === 'hapus'}
		guru={dialog.type === 'hapus' ? dialog.guru : null}
		onConfirm={handleConfirmDelete}
		onClose={handleCloseDialog}
	/>
</div>
