<script lang="ts">
	import { page } from '$app/state';
	import {
		AkunAdminDetailContent,
		INITIAL_ADMIN,
		findAdminById
	} from '#lib/features/admin/akun-admin/index.ts';

	let adminId = $derived(page.params.uuid_admin ?? '');
	let admin = $derived(findAdminById(INITIAL_ADMIN, adminId));
</script>

<svelte:head>
	<title>Detail Admin - SIM-PKL Admin</title>
</svelte:head>

{#if admin}
	{#key adminId}
		<AkunAdminDetailContent {admin} />
	{/key}
{:else}
	<div class="mx-auto w-full max-w-6xl">
		<div
			role="alert"
			class="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 sm:p-6"
		>
			<p class="font-semibold">Data admin tidak ditemukan.</p>
			<p class="mt-1">
				ID admin <span class="break-all font-mono">{adminId || '(kosong)'}</span> tidak terdaftar
				pada daftar akun admin.
			</p>
			<a
				href="/admin/akun-admin"
				class="mt-4 inline-flex min-h-11 w-full items-center justify-center rounded-lg border border-red-200 bg-white px-4 text-sm font-medium text-red-700 transition-colors hover:bg-red-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 sm:w-auto"
			>
				Kembali ke Daftar Admin
			</a>
		</div>
	</div>
{/if}
