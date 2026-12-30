<script lang="ts">
	import {
		AkunAdminDetailStatusField,
		type StatusAdmin
	} from '#lib/features/admin/akun-admin/index.ts';
	import type { AdminProfile, AdminProfileField } from '../types.ts';
	import ProfileFieldInput from './profile_field.svelte';

	let {
		profile,
		onSaveField,
		onSaveStatus
	}: {
		profile: AdminProfile;
		onSaveField: (field: AdminProfileField, value: string) => void;
		onSaveStatus: (status: StatusAdmin) => void;
	} = $props();
</script>

<div class="rounded-xl border border-[#e6d9cc] bg-white p-4 shadow-sm sm:p-6">
	<h2 class="mb-4 text-lg font-semibold text-[#6f4e37]">Data Admin</h2>

	<div>
		<ProfileFieldInput
			field="username"
			label="Nama (Username)"
			value={profile.username}
			autocomplete="username"
			onSave={onSaveField}
		/>
		<p class="mt-1 text-xs text-[#8c6b54]">Username dipakai untuk masuk ke akun admin.</p>
	</div>

	<div class="mt-4">
		<AkunAdminDetailStatusField
			status={profile.status}
			namaAdmin={profile.username}
			onSave={onSaveStatus}
		/>
	</div>
</div>
