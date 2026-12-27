<script lang="ts">
	import type { MentorGrup } from '../../types.ts';

	let { mentor }: { mentor: MentorGrup } = $props();

	let nama = $derived(mentor.nama.trim() ? mentor.nama : 'Belum diisi');
	let phone = $derived(mentor.phone.trim() ? mentor.phone : 'Belum diisi');
</script>

<div class="flex min-w-0 flex-col gap-5 rounded-lg border border-[#e6d9cc] bg-slate-50 p-4 sm:p-5">
	<h2 class="flex items-center gap-2 text-lg font-semibold text-[#6f4e37]">
		<svg class="h-5 w-5 shrink-0 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
			<path
				stroke-linecap="round"
				stroke-linejoin="round"
				stroke-width="2"
				d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
			/>
		</svg>
		Informasi Mentor PKL
	</h2>

	<div class="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2">
		<div class="flex min-w-0 flex-col gap-1.5">
			<span class="text-sm font-medium text-[#6f4e37]/80">Nama Mentor</span>
			<div class="w-full break-words rounded-lg border border-[#e6d9cc] bg-white px-4 py-2.5 text-sm text-[#6f4e37] {mentor.nama.trim()
				? ''
				: 'italic text-[#6f4e37]/60'}">
				{nama}
			</div>
		</div>

		<div class="flex min-w-0 flex-col gap-1.5">
			<span class="text-sm font-medium text-[#6f4e37]/80">Nomor Telepon Mentor</span>
			<div class="w-full break-words rounded-lg border border-[#e6d9cc] bg-white px-4 py-2.5 text-sm text-[#6f4e37] {mentor.phone.trim()
				? ''
				: 'italic text-[#6f4e37]/60'}">
				{phone}
			</div>
		</div>
	</div>
</div>
