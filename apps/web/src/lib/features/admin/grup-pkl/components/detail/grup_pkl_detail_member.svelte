<script lang="ts">
	import { formatKelas } from '#lib/utils/kelas.ts';
	import type { OpsiSiswaGrup } from '../../types.ts';

	let {
		members,
		ketuaId,
		bisaDiedit,
		onEditAnggota,
		onEditKetua
	}: {
		members: readonly OpsiSiswaGrup[];
		ketuaId: string;
		bisaDiedit: boolean;
		onEditAnggota: () => void;
		onEditKetua: () => void;
	} = $props();

	let ketua = $derived(members.find((member) => member.id === ketuaId) ?? null);
	let labelStatus = $derived(ketua ? `Ketua: ${ketua.nama}` : 'Belum ada ketua');
	let labelAksiKetua = $derived(ketua ? 'Ubah Ketua' : 'Pilih Ketua');
</script>

{#snippet statusBadge(isKetua: boolean)}
	{#if isKetua}
		<span
			class="inline-flex shrink-0 items-center rounded border border-orange-200 bg-orange-50 px-2 py-1 text-xs font-semibold text-orange-700"
		>
			Ketua
		</span>
	{:else}
		<span
			class="inline-flex shrink-0 items-center rounded border border-[#e6d9cc] bg-[#f4ebe1] px-2 py-1 text-xs font-medium text-[#6f4e37]"
		>
			Member
		</span>
	{/if}
{/snippet}

<div class="@container flex min-w-0 flex-col gap-4 rounded-lg border border-[#e6d9cc] bg-slate-50 p-4 sm:p-5">
	<div class="flex flex-col gap-3 @md:flex-row @md:items-center @md:justify-between">
		<h2 class="flex items-center gap-2 text-lg font-semibold text-[#6f4e37]">
			<svg class="h-5 w-5 shrink-0 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
				<path
					stroke-linecap="round"
					stroke-linejoin="round"
					stroke-width="2"
					d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
				/>
			</svg>
			Detail Anggota
		</h2>

		<div class="flex min-w-0 flex-col gap-2 @md:flex-row @md:flex-wrap @md:items-center @md:justify-end">
			<span
				role="status"
				aria-live="polite"
				class="inline-flex min-h-7 w-fit max-w-full items-center break-words rounded-full border px-2.5 py-1 text-xs font-semibold {ketua
					? 'border-orange-200 bg-orange-50 text-orange-700'
					: 'border-[#e6d9cc] bg-[#f4ebe1] text-[#6f4e37]'}"
			>
				{labelStatus}
			</span>

			{#if bisaDiedit}
				<div class="flex flex-col gap-2 @sm:flex-row">
					<button
						type="button"
						onclick={onEditAnggota}
						class="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-orange-300 bg-orange-50 px-4 text-sm font-semibold text-orange-700 shadow-sm transition-colors hover:bg-orange-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 @md:w-auto"
					>
						Ubah Anggota
					</button>
					<button
						type="button"
						onclick={onEditKetua}
						disabled={members.length === 0}
						class="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-orange-300 bg-orange-50 px-4 text-sm font-semibold text-orange-700 shadow-sm transition-colors hover:bg-orange-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 @md:w-auto"
					>
						{labelAksiKetua}
					</button>
				</div>
			{/if}
		</div>
	</div>

	{#if members.length === 0}
		<div
			role="status"
			class="rounded-lg border-2 border-dashed border-[#e6d9cc] bg-white/50 px-4 py-8 text-center text-sm italic text-[#6f4e37]/60"
		>
			Belum ada anggota kelompok.
		</div>
	{:else}
		<ul class="flex flex-col gap-3 @md:hidden">
			{#each members as member (member.id)}
				{@const isKetua = member.id === ketuaId}
				<li
					class="rounded-lg border p-3 {isKetua
						? 'border-orange-200 bg-orange-50/40'
						: 'border-[#e6d9cc] bg-white'}"
				>
					<div class="flex items-start justify-between gap-3">
						<div class="min-w-0">
							<p class="break-words text-sm font-semibold text-[#6f4e37]">{member.nama}</p>
							<p class="mt-1 break-all font-mono text-xs text-[#6f4e37]/70">
								<span class="sr-only">NIS </span>{member.nis}
							</p>
						</div>
						{@render statusBadge(isKetua)}
					</div>
					<dl class="mt-3 flex flex-col gap-1.5 border-t border-[#e6d9cc] pt-3 text-xs">
						<div class="flex flex-wrap gap-x-2">
							<dt class="text-[#6f4e37]/60">Kelas</dt>
							<dd class="break-words text-[#6f4e37]">{formatKelas(member.kelas)}</dd>
						</div>
						<div class="flex flex-wrap gap-x-2">
							<dt class="text-[#6f4e37]/60">Program</dt>
							<dd class="break-words text-[#6f4e37]">{member.programKeahlian}</dd>
						</div>
					</dl>
				</li>
			{/each}
		</ul>

		<div class="hidden overflow-x-auto rounded-lg border border-[#e6d9cc] bg-white shadow-sm @md:block">
			<table class="w-full min-w-[460px] text-left text-sm text-[#6f4e37]">
				<caption class="sr-only">Daftar anggota kelompok PKL</caption>
				<thead class="border-b border-[#e6d9cc] bg-[#f4ebe1] text-xs uppercase text-[#6f4e37]">
					<tr>
						<th scope="col" class="px-4 py-3">NIS</th>
						<th scope="col" class="px-4 py-3">Nama</th>
						<th scope="col" class="px-4 py-3">Kelas &amp; Program</th>
						<th scope="col" class="px-4 py-3 text-center">Status</th>
					</tr>
				</thead>
				<tbody class="divide-y divide-[#e6d9cc]">
					{#each members as member (member.id)}
						{@const isKetua = member.id === ketuaId}
						<tr class="transition-colors hover:bg-orange-50/50 {isKetua ? 'bg-orange-50/40' : ''}">
							<td class="whitespace-nowrap px-4 py-3 font-mono text-xs font-medium text-[#6f4e37]">
								{member.nis}
							</td>
							<td class="break-words px-4 py-3">{member.nama}</td>
							<td class="px-4 py-3">
								<span class="block">{formatKelas(member.kelas)}</span>
								<span class="mt-0.5 block break-words text-xs text-[#6f4e37]/70">
									{member.programKeahlian}
								</span>
							</td>
							<td class="px-4 py-3 text-center">{@render statusBadge(isKetua)}</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	{/if}
</div>
