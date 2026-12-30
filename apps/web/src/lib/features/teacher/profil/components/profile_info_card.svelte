<script lang="ts">
	import { NIP_ERROR } from '../constants.ts';
	import type { ProfilGuru, ProfilGuruField } from '../types.ts';
	import type { ProgramKeahlian } from '../constants.ts';
	import { isValidNip } from '../utils/profil.ts';
	import ProfileField from './profile_field.svelte';
	import ProfileProgramField from './profile_program_field.svelte';

	let {
		profile,
		onSaveField,
		onSavePrograms
	}: {
		profile: ProfilGuru;
		onSaveField: (field: ProfilGuruField, value: string) => void;
		onSavePrograms: (programs: ProgramKeahlian[]) => void;
	} = $props();

	function validasiNip(nilai: string): string {
		return isValidNip(nilai) ? '' : NIP_ERROR;
	}
</script>

<div class="rounded-xl border border-[#e6d9cc] bg-white p-4 shadow-sm sm:p-6">
	<h2 class="mb-4 text-lg font-semibold text-[#6f4e37]">Data Guru</h2>

	<div class="grid grid-cols-1 gap-4">
		<ProfileField
			field="nama"
			label="Nama Lengkap"
			value={profile.nama}
			autocomplete="name"
			onSave={onSaveField}
		/>

		<ProfileField
			field="nip"
			label="NIP"
			value={profile.nip}
			validate={validasiNip}
			inputmode="numeric"
			onSave={onSaveField}
		/>

		<ProfileProgramField programs={profile.programKeahlian} onSave={onSavePrograms} />
	</div>
</div>
