<script lang="ts">
	import MentorInfoInput from './mentor_info_input.svelte';

	let {
		mentor,
		onSave
	}: {
		mentor: { nama: string; phone: string };
		onSave: (field: 'nama' | 'phone', value: string) => void;
	} = $props();
</script>

<div class="bg-slate-50 border border-[#e6d9cc] rounded-lg p-4 sm:p-5 flex flex-col gap-5">
	<h2 class="text-lg font-semibold text-[#6f4e37] flex items-center gap-2">
		<svg class="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
		Informasi Mentor PKL
	</h2>

	<div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
		<MentorInfoInput
			id="mentor-name"
			label="Nama Mentor"
			value={mentor.nama}
			onSave={(value) => onSave('nama', value)}
		/>
		<MentorInfoInput
			id="mentor-phone"
			label="Nomor Telepon Mentor"
			type="tel"
			value={mentor.phone}
			onSave={(value) => onSave('phone', value)}
		/>
	</div>
</div>
