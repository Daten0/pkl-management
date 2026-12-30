<script lang="ts">
	import { INITIAL_PROGRAM_KEAHLIAN, PAGE_SIZE, SEMUA_STATUS } from '../constants.ts';
	import type {
		DialogState,
		FilterStatus,
		ProgramKeahlian,
		ProgramKeahlianInput
	} from '../types.ts';
	import { filterProgramKeahlian, generateProgramKeahlianId } from '../utils/program_keahlian.ts';
	import ProgramKeahlianDeleteDialog from './program_keahlian_delete_dialog.svelte';
	import ProgramKeahlianFormDialog from './program_keahlian_form_dialog.svelte';
	import ProgramKeahlianTable from './program_keahlian_table.svelte';
	import ProgramKeahlianToolbar from './program_keahlian_toolbar.svelte';

	let programList = $state<ProgramKeahlian[]>(INITIAL_PROGRAM_KEAHLIAN.map((program) => ({ ...program })));
	let statusFilter = $state<FilterStatus>(SEMUA_STATUS);
	let currentPage = $state(1);
	let dialog = $state<DialogState>({ type: 'tutup' });

	let filteredProgram = $derived(filterProgramKeahlian(programList, statusFilter));
	let totalItems = $derived(filteredProgram.length);
	let totalPages = $derived(Math.max(1, Math.ceil(totalItems / PAGE_SIZE)));
	let halamanAktif = $derived(Math.min(Math.max(currentPage, 1), totalPages));
	let awalBaris = $derived((halamanAktif - 1) * PAGE_SIZE);
	let pagedProgram = $derived(filteredProgram.slice(awalBaris, awalBaris + PAGE_SIZE));
	let akhirBaris = $derived(Math.min(awalBaris + pagedProgram.length, totalItems));

	$effect(() => {
		if (currentPage > totalPages) {
			currentPage = totalPages;
		} else if (currentPage < 1) {
			currentPage = 1;
		}
	});

	function handleStatusFilterChange(value: FilterStatus) {
		statusFilter = value;
		currentPage = 1;
	}

	function handleResetFilter() {
		statusFilter = SEMUA_STATUS;
		currentPage = 1;
	}

	function handlePageChange(page: number) {
		currentPage = Math.min(Math.max(page, 1), totalPages);
	}

	function handleOpenTambah() {
		dialog = { type: 'tambah' };
	}

	function handleOpenEdit(program: ProgramKeahlian) {
		dialog = { type: 'edit', program };
	}

	function handleOpenDelete(program: ProgramKeahlian) {
		dialog = { type: 'hapus', program };
	}

	function handleCloseDialog() {
		dialog = { type: 'tutup' };
	}

	function handleSaveProgram(input: ProgramKeahlianInput) {
		if (dialog.type === 'edit') {
			const editedId = dialog.program.id;
			programList = programList.map((program) =>
				program.id === editedId ? { ...input, id: editedId } : program
			);
		} else if (dialog.type === 'tambah') {
			programList = [{ ...input, id: generateProgramKeahlianId() }, ...programList];
			statusFilter = SEMUA_STATUS;
			currentPage = 1;
		}

		dialog = { type: 'tutup' };
	}

	function handleConfirmDelete() {
		if (dialog.type !== 'hapus') return;

		const deletedId = dialog.program.id;
		programList = programList.filter((program) => program.id !== deletedId);
		dialog = { type: 'tutup' };
	}
</script>

<div class="mx-auto w-full max-w-7xl space-y-6">
	<div>
		<h2 class="text-xl font-bold text-[#6f4e37] sm:text-2xl">Manajemen Program Keahlian</h2>
		<p class="mt-1 text-sm text-[#8c6b54]">
			Kelola daftar program keahlian yang tersedia untuk data mitra PKL.
		</p>
	</div>

	<section
		class="min-w-0 space-y-4 rounded-xl border border-[#e6d9cc] bg-white p-4 shadow-sm sm:p-5 lg:p-6"
		aria-label="Data Program Keahlian"
	>
		<ProgramKeahlianToolbar
			{statusFilter}
			onStatusFilterChange={handleStatusFilterChange}
			onTambah={handleOpenTambah}
		/>

		<ProgramKeahlianTable
			rows={pagedProgram}
			allRows={filteredProgram}
			hasAnyData={programList.length > 0}
			{totalItems}
			{halamanAktif}
			{totalPages}
			{awalBaris}
			{akhirBaris}
			onPageChange={handlePageChange}
			onEdit={handleOpenEdit}
			onDelete={handleOpenDelete}
			onResetFilter={handleResetFilter}
		/>
	</section>

	<ProgramKeahlianFormDialog
		open={dialog.type === 'tambah' || dialog.type === 'edit'}
		program={dialog.type === 'edit' ? dialog.program : null}
		onSave={handleSaveProgram}
		onClose={handleCloseDialog}
	/>

	<ProgramKeahlianDeleteDialog
		open={dialog.type === 'hapus'}
		program={dialog.type === 'hapus' ? dialog.program : null}
		onConfirm={handleConfirmDelete}
		onClose={handleCloseDialog}
	/>
</div>
