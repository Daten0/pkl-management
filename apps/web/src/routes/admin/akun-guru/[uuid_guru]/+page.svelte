<script lang="ts">
	import { page } from '$app/state';
	import {
		AkunGuruDetailContent,
		INITIAL_GURU,
		findGuruById
	} from '#lib/features/admin/akun-guru/index.ts';

	let guruId = $derived(page.params.uuid_guru ?? '');
	let guru = $derived(findGuruById(INITIAL_GURU, guruId));
</script>

<svelte:head>
	<title>Detail Guru - SIM-PKL Admin</title>
</svelte:head>

{#if guru}
	{#key guruId}
		<AkunGuruDetailContent {guru} />
	{/key}
{:else}
	<div class="mx-auto w-full max-w-6xl">
		<div
			role="alert"
			class="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 sm:p-6"
		>
			<p class="font-semibold">Data guru tidak ditemukan.</p>
			<p class="mt-1">
				ID guru <span class="break-all font-mono">{guruId || '(kosong)'}</span> tidak terdaftar
				pada daftar akun guru.
			</p>
			<a
				href="/admin/akun-guru"
				class="mt-4 inline-flex min-h-11 w-full items-center justify-center rounded-lg border border-red-200 bg-white px-4 text-sm font-medium text-red-700 transition-colors hover:bg-red-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 sm:w-auto"
			>
				Kembali ke Daftar Guru
			</a>
		</div>
	</div>
{/if}
