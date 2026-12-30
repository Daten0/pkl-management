<script lang="ts">
	import type { StatusAdmin } from '#lib/features/admin/akun-admin/index.ts';
	import type { AdminProfile, AdminProfileField } from '../types.ts';
	import ProfileHeader from './profile_header.svelte';
	import ProfileInfoCard from './profile_info_card.svelte';
	import PasswordUpdateCard from './update_password.svelte';

	// Data contoh sampai endpoint profil admin tersedia.
	let adminProfile = $state<AdminProfile>({
		username: 'Administrator',
		status: 'Super Admin'
	});

	function handleSaveField(field: AdminProfileField, value: string) {
		adminProfile[field] = value;
		// TODO: ganti dengan PATCH /admin/profil dengan body { [field]: value }.
	}

	function handleSaveStatus(status: StatusAdmin) {
		adminProfile.status = status;
		// TODO: ganti dengan endpoint ubah status admin; otorisasi Super Admin wajib di server.
	}
</script>

<div class="mx-auto w-full max-w-4xl space-y-6">
	<ProfileHeader
		title="Profil Admin"
		description="Kelola informasi akun administrator dan pembaruan kredensial."
	/>

	<div class="grid grid-cols-1 gap-6">
		<ProfileInfoCard
			profile={adminProfile}
			onSaveField={handleSaveField}
			onSaveStatus={handleSaveStatus}
		/>
		<PasswordUpdateCard />
	</div>
</div>
