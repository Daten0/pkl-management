<script lang="ts">
	import type { AdminProfile, AdminProfileField } from '../types.ts';
	import ProfileFieldInput from './profile_field.svelte';

	let {
		profile,
		onSaveField
	}: {
		profile: AdminProfile;
		onSaveField: (field: AdminProfileField, value: string) => void;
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
		<span class="mb-1 block text-sm font-medium text-[#6f4e37]">Status Akun Admin</span>
		<div class="flex min-h-11 w-full cursor-default items-center rounded-lg border border-[#e6d9cc] bg-[#f4ebe1]/40 px-3 py-2 text-[#6f4e37]">
			{profile.status}
		</div>
		<p class="mt-1 text-xs text-[#8c6b54]">Status akun ditetapkan oleh sistem dan tidak dapat diubah.</p>
	</div>
</div>
