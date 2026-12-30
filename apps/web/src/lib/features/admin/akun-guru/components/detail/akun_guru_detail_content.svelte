<script lang="ts">
	import { PROGRAM_KEAHLIAN } from '../../constants.ts';
	import type { ProgramKeahlian } from '../../constants.ts';
	import type { Guru, GuruField } from '../../types.ts';
	import AkunGuruDetailHeader from './akun_guru_detail_header.svelte';
	import AkunGuruDetailInfoCard from './akun_guru_detail_info_card.svelte';
	import AkunGuruDetailPhotoCard from './akun_guru_detail_photo_card.svelte';
	import AkunGuruResetPasswordCard from './akun_guru_reset_password_card.svelte';

	let { guru: guruAwal }: { guru: Guru } = $props();

	// Salinan data dummy agar edit tidak mengubah INITIAL_GURU. Daftar program hanya
	// diganti utuh (tidak pernah dimutasi), jadi salin dangkal sudah cukup.
	// Navigasi antar-guru dipaksa remount lewat {#key uuid_guru} di +page.svelte.
	// svelte-ignore state_referenced_locally
	let guru = $state<Guru>({ ...guruAwal });

	function handleSaveField(field: GuruField, value: string) {
		guru[field] = value;
		// TODO: ganti dengan PATCH /admin/akun-guru/{id} saat endpoint tersedia.
	}

	function handleSavePrograms(programs: ProgramKeahlian[]) {
		if (programs.length === 0) return;

		// Urutkan mengikuti urutan PROGRAM_KEAHLIAN agar tampilan konsisten.
		guru.programKeahlian = PROGRAM_KEAHLIAN.filter((program) =>
			programs.includes(program)
		) as [ProgramKeahlian, ...ProgramKeahlian[]];
		// TODO: ganti dengan PATCH /admin/akun-guru/{id} saat endpoint tersedia.
	}

	function handleChangePhoto(fotoUrl: string) {
		guru.fotoUrl = fotoUrl;
		// TODO: ganti dengan upload multipart ke endpoint foto guru.
	}
</script>

<div class="mx-auto w-full max-w-6xl">
	<div class="space-y-6">
		<AkunGuruDetailHeader
			title="Detail Guru"
			description="Kelola informasi data guru, foto, dan password akun guru."
		/>

		<div class="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,15rem)_minmax(0,1fr)]">
			<AkunGuruDetailPhotoCard {guru} onChangePhoto={handleChangePhoto} />

			<div class="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
				<AkunGuruDetailInfoCard
					{guru}
					onSaveField={handleSaveField}
					onSavePrograms={handleSavePrograms}
				/>
				<AkunGuruResetPasswordCard namaGuru={guru.nama} />
			</div>
		</div>
	</div>
</div>
