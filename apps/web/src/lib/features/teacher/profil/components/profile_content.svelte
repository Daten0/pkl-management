<script lang="ts">
	import { DUMMY_PROFIL_GURU, PROGRAM_KEAHLIAN } from '../constants.ts';
	import type { ProgramKeahlian } from '../constants.ts';
	import type { ProfilGuru, ProfilGuruField } from '../types.ts';
	import ProfileHeader from './profile_header.svelte';
	import ProfileInfoCard from './profile_info_card.svelte';
	import ProfilePhotoCard from './profile_photo_card.svelte';
	import ResetPasswordCard from './reset_password_card.svelte';

	// Salinan data dummy agar edit tidak mengubah DUMMY_PROFIL_GURU. Daftar program
	// diganti utuh oleh handler, jadi salinan dangkal sudah cukup.
	// svelte-ignore state_referenced_locally
	let profil = $state<ProfilGuru>({
		...DUMMY_PROFIL_GURU,
		programKeahlian: [...DUMMY_PROFIL_GURU.programKeahlian]
	});

	function handleSaveField(field: ProfilGuruField, value: string) {
		profil[field] = value;
		// TODO: ganti dengan PATCH /guru/profil saat endpoint tersedia.
	}

	function handleSavePrograms(programs: ProgramKeahlian[]) {
		if (programs.length === 0) return;

		profil.programKeahlian = PROGRAM_KEAHLIAN.filter((program) =>
			programs.includes(program)
		) as [ProgramKeahlian, ...ProgramKeahlian[]];
		// TODO: ganti dengan PATCH /guru/profil saat endpoint tersedia.
	}

	function handleChangePhoto(fotoUrl: string) {
		profil.fotoUrl = fotoUrl;
		// TODO: ganti dengan upload multipart ke endpoint foto profil guru.
	}
</script>

<div class="mx-auto w-full max-w-6xl">
	<div class="space-y-6">
		<ProfileHeader
			title="Profil Guru"
			description="Kelola informasi data guru, foto, dan password akun Anda."
		/>

		<div class="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,15rem)_minmax(0,1fr)]">
			<ProfilePhotoCard profile={profil} onChangePhoto={handleChangePhoto} />

			<div class="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
				<ProfileInfoCard
					profile={profil}
					onSaveField={handleSaveField}
					onSavePrograms={handleSavePrograms}
				/>
				<ResetPasswordCard />
			</div>
		</div>
	</div>
</div>
