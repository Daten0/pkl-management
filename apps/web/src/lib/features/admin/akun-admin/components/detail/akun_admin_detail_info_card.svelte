<script lang="ts">
	import type { StatusAdmin } from '../../constants.ts';
	import type { Admin } from '../../types.ts';
	import AkunAdminDetailField from './akun_admin_detail_field.svelte';
	import AkunAdminDetailStatusField from './akun_admin_detail_status_field.svelte';

	let {
		admin,
		onSaveNama,
		onSaveStatus
	}: {
		admin: Admin;
		onSaveNama: (nama: string) => void;
		onSaveStatus: (status: StatusAdmin) => void;
	} = $props();
</script>

<div class="rounded-xl border border-[#e6d9cc] bg-white p-4 shadow-sm sm:p-6">
	<h2 class="mb-4 text-lg font-semibold text-[#6f4e37]">Data Admin</h2>

	<div class="grid grid-cols-1 gap-4">
		<AkunAdminDetailField
			id="detail-admin-nama"
			label="Nama Lengkap"
			value={admin.nama}
			autocomplete="name"
			onSave={onSaveNama}
		/>

		<AkunAdminDetailStatusField
			status={admin.status}
			namaAdmin={admin.nama}
			onSave={onSaveStatus}
		/>
	</div>
</div>
