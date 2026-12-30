<script lang="ts">
	import { page } from '$app/state';
	import {
		AkunSiswaDetailContent,
		INITIAL_SISWA,
		findSiswaById
	} from '#lib/features/admin/akun-siswa/index.ts';

	let siswaId = $derived(page.params.siswa_id ?? '');
	let siswa = $derived(findSiswaById(INITIAL_SISWA, siswaId));
</script>

<svelte:head>
	<title>Detail Siswa - SIM-PKL Admin</title>
</svelte:head>

{#if siswa}
	{#key siswaId}
		<AkunSiswaDetailContent {siswa} />
	{/key}
{:else}
	<div class="mx-auto w-full max-w-6xl">
		<div
			role="alert"
			class="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 sm:p-6"
		>
			<p class="font-semibold">Data siswa tidak ditemukan.</p>
			<p class="mt-1">
				ID siswa <span class="break-all font-mono">{siswaId || '(kosong)'}</span> tidak terdaftar
				pada daftar akun siswa.
			</p>
			<a
				href="/admin/akun-siswa"
				class="mt-4 inline-flex min-h-11 w-full items-center justify-center rounded-lg border border-red-200 bg-white px-4 text-sm font-medium text-red-700 transition-colors hover:bg-red-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 sm:w-auto"
			>
				Kembali ke Daftar Siswa
			</a>
		</div>
	</div>
{/if}
