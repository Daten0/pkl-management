<script lang="ts">
	let {
		title,
		description,
		backHref = '/admin/akun-admin',
		backLabel = 'Kembali'
	}: {
		title: string;
		description: string;
		backHref?: string;
		backLabel?: string;
	} = $props();
</script>

<div class="border-b border-[#e6d9cc] pb-4">
	<div class="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
		<div class="min-w-0">
			<h1 class="text-xl font-bold text-[#6f4e37] sm:text-2xl">{title}</h1>
			<p class="mt-1 text-sm text-[#8c6b54]">{description}</p>
		</div>

		<a
			href={backHref}
			class="inline-flex h-11 shrink-0 items-center justify-center rounded-lg border border-[#e6d9cc] bg-white px-4 text-sm font-medium text-[#6f4e37] transition-colors hover:bg-[#f4ebe1] focus-visible:ring-2 focus-visible:ring-orange-500/40 focus-visible:outline-none"
		>
			{backLabel}
		</a>
	</div>
</div>
