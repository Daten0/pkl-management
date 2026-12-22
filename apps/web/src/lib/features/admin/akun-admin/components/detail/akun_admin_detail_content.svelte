<script lang="ts">
	import type { StatusAdmin } from '../../constants.ts';
	import type { Admin } from '../../types.ts';
	import AkunAdminDetailHeader from './akun_admin_detail_header.svelte';
	import AkunAdminDetailInfoCard from './akun_admin_detail_info_card.svelte';
	import AkunAdminResetPasswordCard from './akun_admin_reset_password_card.svelte';

	let { admin: adminAwal }: { admin: Admin } = $props();

	// Salinan data dummy agar edit tidak mengubah INITIAL_ADMIN. Navigasi antar-admin
	// dipaksa remount lewat {#key uuid_admin} di +page.svelte, jadi cukup menyalin sekali di sini.
	// svelte-ignore state_referenced_locally
	let admin = $state<Admin>({ ...adminAwal });

	function handleSaveNama(nama: string) {
		admin.nama = nama;
		// TODO: ganti dengan PATCH /admin/akun-admin/{id} saat endpoint tersedia.
	}

	function handleSaveStatus(status: StatusAdmin) {
		admin.status = status;
		// TODO: ganti dengan endpoint ubah status admin; otorisasi Super Admin wajib di server.
	}
</script>

<div class="mx-auto w-full max-w-6xl">
	<div class="space-y-6">
		<AkunAdminDetailHeader
			title="Detail Admin"
			description="Kelola informasi data admin dan password akun admin."
		/>

		<div class="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
			<AkunAdminDetailInfoCard
				{admin}
				onSaveNama={handleSaveNama}
				onSaveStatus={handleSaveStatus}
			/>
			<AkunAdminResetPasswordCard namaAdmin={admin.nama} />
		</div>
	</div>
</div>
