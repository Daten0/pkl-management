<script lang="ts">
	import { onMount } from 'svelte';
	import {
		finalisasiPresensiHariIni,
		muatPresensi,
		PresensiBox,
		RiwayatPresensiBox
	} from '#lib/features/student/presensi/index.ts';

	onMount(() => {
		muatPresensi();
		finalisasiPresensiHariIni();

		const interval = setInterval(() => finalisasiPresensiHariIni(), 30_000);
		return () => clearInterval(interval);
	});
</script>

<div class="max-w-7xl mx-auto space-y-6">
	<div>
		<h1 class="text-xl font-bold text-[#6f4e37] sm:text-2xl">Presensi PKL</h1>
		<p class="mt-1 text-sm text-[#8c6b54]">Pantau dan lakukan absensi harian Anda di sini.</p>
	</div>

	<PresensiBox />

	<RiwayatPresensiBox />
</div>
