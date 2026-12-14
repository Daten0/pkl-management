<script lang="ts">
	import { FileUploadZone, Header } from '#lib/features/student/berkas/index.ts';
</script>

<svelte:head>
	<title>Upload Berkas Penilaian</title>
</svelte:head>

<div class="mx-auto w-full max-w-7xl">
	<Header title="Upload Berkas" description="Untuk penilaian guru" />

	<div class="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2">
		<FileUploadZone
			id="upload-presensi"
			label="Riwayat Presensi"
		/>

		<FileUploadZone
			id="upload-jurnal"
			label="Riwayat Aktivitas PKL / Jurnal PKL"
		/>
	</div>
</div>