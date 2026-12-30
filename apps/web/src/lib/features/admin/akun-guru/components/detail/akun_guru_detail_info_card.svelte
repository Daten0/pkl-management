<script lang="ts">
	import { NIP_ERROR } from '../../constants.ts';
	import type { Guru, GuruField } from '../../types.ts';
	import type { ProgramKeahlian } from '../../constants.ts';
	import { isValidNip } from '../../utils/guru.ts';
	import AkunGuruDetailField from './akun_guru_detail_field.svelte';
	import AkunGuruDetailProgramField from './akun_guru_detail_program_field.svelte';

	let {
		guru,
		onSaveField,
		onSavePrograms
	}: {
		guru: Guru;
		onSaveField: (field: GuruField, value: string) => void;
		onSavePrograms: (programs: ProgramKeahlian[]) => void;
	} = $props();

	function validasiNip(nilai: string): string {
		return isValidNip(nilai) ? '' : NIP_ERROR;
	}
</script>

<div class="rounded-xl border border-[#e6d9cc] bg-white p-4 shadow-sm sm:p-6">
	<h2 class="mb-4 text-lg font-semibold text-[#6f4e37]">Data Guru</h2>

	<div class="grid grid-cols-1 gap-4">
		<AkunGuruDetailField
			field="nama"
			label="Nama Lengkap"
			value={guru.nama}
			autocomplete="name"
			onSave={onSaveField}
		/>

		<AkunGuruDetailField
			field="nip"
			label="NIP"
			value={guru.nip}
			validate={validasiNip}
			inputmode="numeric"
			onSave={onSaveField}
		/>

		<AkunGuruDetailProgramField programs={guru.programKeahlian} onSave={onSavePrograms} />
	</div>
</div>
