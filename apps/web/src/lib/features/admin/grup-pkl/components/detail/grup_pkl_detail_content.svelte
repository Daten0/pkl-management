<script lang="ts">
	import {
		OPSI_GRUP_PKL,
		grupPklStore,
		perbaruiAnggotaGrup,
		perbaruiKetuaGrup,
		perbaruiLokasiGrup,
		pilihGuruPembimbing,
		verifikasiGrupPkl
	} from '../../stores/grup_pkl.svelte.ts';
	import type { StatusGrup } from '../../types.ts';
	import {
		bisaMengubahGrup,
		cariAnggotaGrup,
		cariGuruPembimbing,
		cariKetuaGrup,
		cariMitraGrup,
		formatPeriodeGrup
	} from '../../utils/grup_pkl.ts';
	import GrupPklGuruDialog from '../grup_pkl_guru_dialog.svelte';
	import GrupPklVerifikasiDialog from '../grup_pkl_verifikasi_dialog.svelte';
	import GrupPklDetailAnggotaDialog from './grup_pkl_detail_anggota_dialog.svelte';
	import GrupPklDetailKetuaDialog from './grup_pkl_detail_ketua_dialog.svelte';
	import GrupPklDetailLocation from './grup_pkl_detail_location.svelte';
	import GrupPklDetailLokasiDialog from './grup_pkl_detail_lokasi_dialog.svelte';
	import GrupPklDetailMember from './grup_pkl_detail_member.svelte';
	import GrupPklDetailMentor from './grup_pkl_detail_mentor.svelte';
	import GrupPklDetailOther from './grup_pkl_detail_other.svelte';
	import GrupPklDetailTeacher from './grup_pkl_detail_teacher.svelte';

	type DialogDetail = 'tutup' | 'lokasi' | 'anggota' | 'ketua' | 'guru' | 'verifikasi';

	let { grupId }: { grupId: string } = $props();

	let dialog = $state<DialogDetail>('tutup');

	let grup = $derived(grupPklStore.daftar.find((item) => item.id === grupId));
	let bisaDiedit = $derived(grup ? bisaMengubahGrup(grup) : false);
	let mitra = $derived(grup ? cariMitraGrup(grup, OPSI_GRUP_PKL.mitraList) : null);
	let anggota = $derived(grup ? cariAnggotaGrup(grup, OPSI_GRUP_PKL.siswaList) : []);
	let ketua = $derived(grup ? cariKetuaGrup(grup, OPSI_GRUP_PKL.siswaList) : null);
	let guru = $derived(grup ? cariGuruPembimbing(grup, OPSI_GRUP_PKL.guruList) : null);
	let periode = $derived(grup ? formatPeriodeGrup(grup) : '-');

	function tutupDialog() {
		dialog = 'tutup';
	}

	function bukaDialog(jenis: Exclude<DialogDetail, 'tutup'>) {
		if (!grup || !bisaDiedit) return;
		dialog = jenis;
	}

	function handleSimpanLokasi(mitraId: string): string | null {
		if (!grup) return 'Grup PKL tidak ditemukan.';
		const hasil = perbaruiLokasiGrup(grup.id, mitraId);
		if (!hasil.data) return hasil.error ?? 'Lokasi PKL gagal disimpan.';
		dialog = 'tutup';
		return null;
	}

	function handleSimpanAnggota(anggotaIds: string[]): string | null {
		if (!grup) return 'Grup PKL tidak ditemukan.';
		const hasil = perbaruiAnggotaGrup(grup.id, anggotaIds);
		if (!hasil.data) return hasil.error ?? 'Anggota kelompok gagal disimpan.';
		dialog = 'tutup';
		return null;
	}

	function handleSimpanKetua(ketuaId: string): string | null {
		if (!grup) return 'Grup PKL tidak ditemukan.';
		const hasil = perbaruiKetuaGrup(grup.id, ketuaId);
		if (!hasil.data) return hasil.error ?? 'Ketua kelompok gagal disimpan.';
		dialog = 'tutup';
		return null;
	}

	function handleSimpanGuru(guruId: string): string | null {
		if (!grup) return 'Grup PKL tidak ditemukan.';
		const hasil = pilihGuruPembimbing(grup.id, guruId);
		if (!hasil.data) return hasil.error ?? 'Guru pembimbing gagal disimpan.';
		dialog = 'tutup';
		return null;
	}

	function handleVerifikasi(): string | null {
		if (!grup) return 'Grup PKL tidak ditemukan.';
		const hasil = verifikasiGrupPkl(grup.id);
		if (!hasil.data) return hasil.error ?? 'Verifikasi grup PKL gagal.';
		dialog = 'tutup';
		return null;
	}
</script>

{#snippet statusBadge(status: StatusGrup)}
	<span
		class="inline-flex w-fit max-w-full items-center whitespace-nowrap rounded-full border px-2.5 py-1 text-xs font-medium {status ===
		'Sudah Diverifikasi'
			? 'border-green-200 bg-green-50 text-green-700'
			: 'border-red-200 bg-red-50 text-red-700'}"
	>
		{status}
	</span>
{/snippet}

{#if !grup}
	<div class="mx-auto w-full max-w-6xl">
		<div
			role="alert"
			class="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 sm:p-6"
		>
			<p class="font-semibold">Grup PKL tidak ditemukan.</p>
			<p class="mt-1">
				ID grup PKL <span class="break-all font-mono">{grupId || '(kosong)'}</span> tidak terdaftar
				pada daftar grup PKL.
			</p>
			<a
				href="/admin/grup-pkl"
				class="mt-4 inline-flex min-h-11 w-full items-center justify-center rounded-lg border border-red-200 bg-white px-4 text-sm font-medium text-red-700 transition-colors hover:bg-red-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 sm:w-auto"
			>
				Kembali ke Daftar Grup PKL
			</a>
		</div>
	</div>
{:else}
	<div class="mx-auto w-full max-w-7xl space-y-6">
		<div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
			<div class="min-w-0">
				<a
					href="/admin/grup-pkl"
					class="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-orange-600 transition-colors hover:text-orange-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2"
				>
					<svg class="h-4 w-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
					</svg>
					Kembali ke Daftar Grup PKL
				</a>
				<h2 class="mt-1 text-xl font-bold text-[#6f4e37] sm:text-2xl">Detail Grup PKL</h2>
				<p class="mt-1 break-all font-mono text-xs text-[#8c6b54] sm:text-sm">ID: {grup.id}</p>
			</div>
		</div>

		<section
			class="rounded-xl border border-[#e6d9cc] bg-white p-4 shadow-sm sm:p-6"
			aria-label="Detail Grup PKL"
		>
			<div class="flex flex-col gap-4 border-b border-[#e6d9cc] pb-4 sm:flex-row sm:items-start sm:justify-between">
				<div class="min-w-0 space-y-1">
					<h3 class="text-lg font-semibold text-[#6f4e37]">Informasi Grup PKL</h3>
					<p class="break-words text-sm text-[#8c6b54]">{grup.programKeahlian}</p>
				</div>

				<div class="flex flex-col gap-2 sm:flex-row sm:items-center">
					{@render statusBadge(grup.status)}
					{#if bisaDiedit}
						<button
							type="button"
							onclick={() => bukaDialog('verifikasi')}
							class="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-green-600 px-4 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-green-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500 focus-visible:ring-offset-2 sm:w-auto"
						>
							<svg class="h-4 w-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
								<path
									stroke-linecap="round"
									stroke-linejoin="round"
									stroke-width="2"
									d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
								/>
							</svg>
							Verifikasi
						</button>
					{/if}
				</div>
			</div>

			{#if !bisaDiedit}
				<p
					role="status"
					class="mt-4 flex items-start gap-2 rounded-lg border border-green-200 bg-green-50 px-3 py-2 text-xs text-green-800 sm:text-sm"
				>
					<svg class="mt-0.5 h-4 w-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
						/>
					</svg>
					Grup PKL telah diverifikasi. Seluruh data grup tidak dapat diubah lagi.
				</p>
			{/if}

			<div class="mt-6 grid min-w-0 grid-cols-1 gap-5 lg:grid-cols-2">
				<GrupPklDetailLocation
					{mitra}
					period={periode}
					{bisaDiedit}
					onEdit={() => bukaDialog('lokasi')}
				/>

				<GrupPklDetailTeacher
					teacher={guru}
					{bisaDiedit}
					onEdit={() => bukaDialog('guru')}
				/>

				<div class="min-w-0 lg:col-span-2">
					<GrupPklDetailMember
						members={anggota}
						ketuaId={ketua?.id ?? ''}
						{bisaDiedit}
						onEditAnggota={() => bukaDialog('anggota')}
						onEditKetua={() => bukaDialog('ketua')}
					/>
				</div>

				<GrupPklDetailMentor mentor={grup.mentor} />

				<GrupPklDetailOther status={grup.status} />
			</div>
		</section>
	</div>

	<GrupPklDetailLokasiDialog
		open={dialog === 'lokasi'}
		{grup}
		mitraList={OPSI_GRUP_PKL.mitraList}
		onConfirm={handleSimpanLokasi}
		onClose={tutupDialog}
	/>

	<GrupPklDetailAnggotaDialog
		open={dialog === 'anggota'}
		{grup}
		siswaList={OPSI_GRUP_PKL.siswaList}
		onConfirm={handleSimpanAnggota}
		onClose={tutupDialog}
	/>

	<GrupPklDetailKetuaDialog
		open={dialog === 'ketua'}
		{grup}
		siswaList={OPSI_GRUP_PKL.siswaList}
		onConfirm={handleSimpanKetua}
		onClose={tutupDialog}
	/>

	<GrupPklGuruDialog
		open={dialog === 'guru'}
		{grup}
		mitraList={OPSI_GRUP_PKL.mitraList}
		guruList={OPSI_GRUP_PKL.guruList}
		onConfirm={handleSimpanGuru}
		onClose={tutupDialog}
	/>

	<GrupPklVerifikasiDialog
		open={dialog === 'verifikasi'}
		{grup}
		mitraList={OPSI_GRUP_PKL.mitraList}
		siswaList={OPSI_GRUP_PKL.siswaList}
		guruList={OPSI_GRUP_PKL.guruList}
		onConfirm={handleVerifikasi}
		onClose={tutupDialog}
	/>
{/if}
