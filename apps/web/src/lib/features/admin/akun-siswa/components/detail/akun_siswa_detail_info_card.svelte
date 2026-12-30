<script lang="ts">
	import { NAMA_KELAS, formatKelas } from '#lib/utils/kelas.ts';
	import { PROGRAM_KEAHLIAN } from '../../constants.ts';
	import type { Siswa, SiswaField } from '../../types.ts';
	import AkunSiswaDetailField from './akun_siswa_detail_field.svelte';

	let {
		siswa,
		onSaveField
	}: {
		siswa: Siswa;
		onSaveField: (field: SiswaField, value: string) => void;
	} = $props();
</script>

<div class="rounded-xl border border-[#e6d9cc] bg-white p-4 shadow-sm sm:p-6">
	<h2 class="mb-4 text-lg font-semibold text-[#6f4e37]">Data Diri</h2>

	<div class="grid grid-cols-1 gap-4">
		<AkunSiswaDetailField
			field="nama"
			label="Nama Lengkap"
			value={siswa.nama}
			autocomplete="name"
			onSave={onSaveField}
		/>

		<AkunSiswaDetailField field="nis" label="NIS" value={siswa.nis} onSave={onSaveField} />

		<AkunSiswaDetailField
			field="programKeahlian"
			label="Program Keahlian"
			value={siswa.programKeahlian}
			options={PROGRAM_KEAHLIAN}
			onSave={onSaveField}
		/>

		<AkunSiswaDetailField
			field="kelas"
			label="Kelas"
			value={siswa.kelas}
			displayValue={formatKelas(siswa.kelas)}
			options={NAMA_KELAS}
			onSave={onSaveField}
		/>
	</div>
</div>
