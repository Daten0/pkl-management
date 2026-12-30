<script lang="ts">
	import { isNamaKelas } from '#lib/utils/kelas.ts';
	import { PROGRAM_KEAHLIAN } from '../../constants.ts';
	import type { Siswa, SiswaField } from '../../types.ts';
	import AkunSiswaDetailHeader from './akun_siswa_detail_header.svelte';
	import AkunSiswaDetailInfoCard from './akun_siswa_detail_info_card.svelte';
	import AkunSiswaDetailPhotoCard from './akun_siswa_detail_photo_card.svelte';
	import AkunSiswaResetPasswordCard from './akun_siswa_reset_password_card.svelte';

	let { siswa: siswaAwal }: { siswa: Siswa } = $props();

	// Salinan data dummy agar edit tidak mengubah INITIAL_SISWA. Navigasi antar-siswa
	// dipaksa remount lewat {#key siswa_id} di +page.svelte, jadi cukup menyalin sekali di sini.
	// svelte-ignore state_referenced_locally
	let siswa = $state<Siswa>({ ...siswaAwal });

	function handleSaveField(field: SiswaField, value: string) {
		if (field === 'programKeahlian') {
			const program = PROGRAM_KEAHLIAN.find((p) => p === value);
			if (program) siswa.programKeahlian = program;
			return;
		}

		if (field === 'kelas') {
			if (isNamaKelas(value)) siswa.kelas = value;
			return;
		}

		siswa[field] = value;
		// TODO: ganti dengan PATCH /admin/akun-siswa/{id} saat endpoint tersedia.
	}

	function handleChangePhoto(fotoUrl: string) {
		siswa.fotoUrl = fotoUrl;
		// TODO: ganti dengan upload multipart ke endpoint foto siswa.
	}
</script>

<div class="mx-auto w-full max-w-6xl">
	<div class="space-y-6">
		<AkunSiswaDetailHeader
			title="Detail Siswa"
			description="Kelola informasi data diri, foto, dan password akun siswa."
		/>

		<div class="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,15rem)_minmax(0,1fr)]">
			<AkunSiswaDetailPhotoCard {siswa} onChangePhoto={handleChangePhoto} />

			<div class="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
				<AkunSiswaDetailInfoCard {siswa} onSaveField={handleSaveField} />
				<AkunSiswaResetPasswordCard namaSiswa={siswa.nama} />
			</div>
		</div>
	</div>
</div>
