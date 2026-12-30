<script lang="ts">
	import { page } from '$app/state';
	import { GrupPklDetailContent } from '#lib/features/admin/grup-pkl/index.ts';

	const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

	let grupId = $derived(page.params.uuid_grup ?? '');
	let idValid = $derived(UUID_REGEX.test(grupId));
</script>

<svelte:head>
	<title>Detail Grup PKL - SIM-PKL Admin</title>
</svelte:head>

{#if idValid}
	{#key grupId}
		<GrupPklDetailContent {grupId} />
	{/key}
{:else}
	<div class="mx-auto w-full max-w-6xl">
		<div
			role="alert"
			class="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 sm:p-6"
		>
			<p class="font-semibold">ID grup PKL tidak valid.</p>
			<p class="mt-1">
				ID grup PKL <span class="break-all font-mono">{grupId || '(kosong)'}</span> bukan UUID yang
				valid.
			</p>
			<a
				href="/admin/grup-pkl"
				class="mt-4 inline-flex min-h-11 w-full items-center justify-center rounded-lg border border-red-200 bg-white px-4 text-sm font-medium text-red-700 transition-colors hover:bg-red-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 sm:w-auto"
			>
				Kembali ke Daftar Grup PKL
			</a>
		</div>
	</div>
{/if}
