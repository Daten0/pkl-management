<!-- src/lib/features/admin/dashboard/components/dashboard_content.svelte -->
<script lang="ts">
	import { DUMMY_NOTIFIKASI_AKSI } from '../constants.ts';
	import NotifikasiAksi from './notifikasi_aksi.svelte';
</script>

<div class="max-w-7xl mx-auto space-y-6">
	<!-- Header Dashboard -->
	<div>
		<h2 class="text-xl font-bold text-[#6f4e37] sm:text-2xl">Dashboard Administrator</h2>
		<p class="text-[#8c6b54] text-sm mt-1">Ringkasan data dan persetujuan aksi sistem PKL.</p>
	</div>

	<!-- Baris Atas: 3 UI Box Statistik -->
	<div class="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
		<!-- Box 1: Siswa Terdaftar -->
		<div class="bg-white rounded-xl shadow-sm border border-[#e6d9cc] p-4 sm:p-5 flex items-center justify-between">
			<div>
				<p class="text-sm font-medium text-[#8c6b54]">Siswa Terdaftar</p>
				<h3 class="text-3xl font-bold text-orange-500 mt-1">245</h3>
			</div>
			<div class="w-12 h-12 bg-orange-100 text-orange-500 rounded-full flex items-center justify-center text-2xl">
				🎓
			</div>
		</div>

		<!-- Box 2: Guru Terdaftar -->
		<div class="bg-white rounded-xl shadow-sm border border-[#e6d9cc] p-4 sm:p-5 flex items-center justify-between">
			<div>
				<p class="text-sm font-medium text-[#8c6b54]">Guru Terdaftar</p>
				<h3 class="text-3xl font-bold text-orange-500 mt-1">32</h3>
			</div>
			<div class="w-12 h-12 bg-orange-100 text-orange-500 rounded-full flex items-center justify-center text-2xl">
				👨‍🏫
			</div>
		</div>

		<!-- Box 3: Admin Terdaftar -->
		<div class="bg-white rounded-xl shadow-sm border border-[#e6d9cc] p-4 sm:p-5 flex items-center justify-between">
			<div>
				<p class="text-sm font-medium text-[#8c6b54]">Admin Terdaftar</p>
				<h3 class="text-3xl font-bold text-[#6f4e37] mt-1">3</h3>
			</div>
			<div class="w-12 h-12 bg-[#f4ebe1] text-[#6f4e37] rounded-full flex items-center justify-center text-2xl">
				🛡️
			</div>
		</div>
	</div>

	<NotifikasiAksi notifikasi={DUMMY_NOTIFIKASI_AKSI} />
</div>
