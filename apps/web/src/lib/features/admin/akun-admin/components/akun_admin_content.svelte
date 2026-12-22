<script lang="ts">
	import { goto } from '$app/navigation';
	import { INITIAL_ADMIN, PAGE_SIZE, SEMUA_STATUS } from '../constants.ts';
	import type { Admin, DialogState, FilterStatus } from '../types.ts';
	import { filterAdmin } from '../utils/admin.ts';
	import AkunAdminDeleteDialog from './akun_admin_delete_dialog.svelte';
	import AkunAdminTable from './akun_admin_table.svelte';
	import AkunAdminToolbar from './akun_admin_toolbar.svelte';

	let adminList = $state<Admin[]>(INITIAL_ADMIN.map((admin) => ({ ...admin })));
	let query = $state('');
	let statusFilter = $state<FilterStatus>(SEMUA_STATUS);
	let currentPage = $state(1);
	let dialog = $state<DialogState>({ type: 'tutup' });

	let filteredAdmin = $derived(filterAdmin(adminList, query, statusFilter));
	let totalItems = $derived(filteredAdmin.length);
	let totalPages = $derived(Math.max(1, Math.ceil(totalItems / PAGE_SIZE)));
	let halamanAktif = $derived(Math.min(Math.max(currentPage, 1), totalPages));
	let awalBaris = $derived((halamanAktif - 1) * PAGE_SIZE);
	let pagedAdmin = $derived(filteredAdmin.slice(awalBaris, awalBaris + PAGE_SIZE));
	let akhirBaris = $derived(Math.min(awalBaris + pagedAdmin.length, totalItems));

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

	function handleStatusFilterChange(value: FilterStatus) {
		statusFilter = value;
		currentPage = 1;
	}

	function handleResetFilter() {
		query = '';
		statusFilter = SEMUA_STATUS;
		currentPage = 1;
	}

	function handlePageChange(page: number) {
		currentPage = Math.min(Math.max(page, 1), totalPages);
	}

	function handleDetail(admin: Admin) {
		void goto(`/admin/akun-admin/${admin.id}`);
	}

	function handleOpenDelete(admin: Admin) {
		dialog = { type: 'hapus', admin };
	}

	function handleCloseDialog() {
		dialog = { type: 'tutup' };
	}

	function handleConfirmDelete() {
		if (dialog.type !== 'hapus') return;

		const deletedId = dialog.admin.id;
		adminList = adminList.filter((admin) => admin.id !== deletedId);
		dialog = { type: 'tutup' };
	}
</script>

<div class="mx-auto w-full max-w-7xl space-y-6">
	<div>
		<h2 class="text-xl font-bold text-[#6f4e37] sm:text-2xl">Data Admin</h2>
		<p class="mt-1 text-sm text-[#8c6b54]">
			Kelola akun admin dan Super Admin untuk aplikasi PKL.
		</p>
	</div>

	<section
		class="min-w-0 space-y-4 rounded-xl border border-[#e6d9cc] bg-white p-4 shadow-sm sm:p-5 lg:p-6"
		aria-label="Data Admin"
	>
		<AkunAdminToolbar
			{query}
			{statusFilter}
			onQueryChange={handleQueryChange}
			onStatusFilterChange={handleStatusFilterChange}
		/>

		<AkunAdminTable
			rows={pagedAdmin}
			allRows={filteredAdmin}
			hasAnyData={adminList.length > 0}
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

	<AkunAdminDeleteDialog
		open={dialog.type === 'hapus'}
		admin={dialog.type === 'hapus' ? dialog.admin : null}
		onConfirm={handleConfirmDelete}
		onClose={handleCloseDialog}
	/>
</div>
