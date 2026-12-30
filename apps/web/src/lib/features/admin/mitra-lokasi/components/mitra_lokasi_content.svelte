<script lang="ts">
	import { tick } from 'svelte';
	import {
		INITIAL_MITRA,
		PAGE_SIZE,
		SEMUA_PROGRAM,
		TAMPILKAN_SURAT_MOU
	} from '../constants.ts';
	import type {
		FilterProgram,
		MitraDialogState,
		MitraKontrak,
		MitraLokasi,
		MitraLokasiInput
	} from '../types.ts';
	import { getHariIniIso, statusKontrak } from '../utils/kontrak.ts';
	import { filterMitra, generateMitraId, hitungRingkasanMitra } from '../utils/mitra.ts';
	import MitraDeleteDialog from './mitra_delete_dialog.svelte';
	import MitraFormDialog from './mitra_form_dialog.svelte';
	import MitraMoUViewer from './mitra_mou_viewer.svelte';
	import MitraPerpanjangDialog from './mitra_perpanjang_dialog.svelte';
	import MitraRingkasan from './mitra_ringkasan.svelte';
	import MitraTable from './mitra_table.svelte';
	import MitraToolbar from './mitra_toolbar.svelte';

	let mitraList = $state<MitraLokasi[]>(
		INITIAL_MITRA.map((mitra) => ({
			...mitra,
			koordinat: { ...mitra.koordinat },
			kontrak: { ...mitra.kontrak }
		}))
	);
	let query = $state('');
	let programFilter = $state<FilterProgram>(SEMUA_PROGRAM);
	let currentPage = $state(1);
	let dialog = $state<MitraDialogState>({ type: 'tutup' });
	let hariIni = $state(getHariIniIso());
	let previewId = $state<string | null>(null);
	let listScrollTop = 0;

	let filteredMitra = $derived(filterMitra(mitraList, query, programFilter));
	let totalItems = $derived(filteredMitra.length);
	let totalPages = $derived(Math.max(1, Math.ceil(totalItems / PAGE_SIZE)));
	let halamanAktif = $derived(Math.min(Math.max(currentPage, 1), totalPages));
	let awalBaris = $derived((halamanAktif - 1) * PAGE_SIZE);
	let pagedMitra = $derived(filteredMitra.slice(awalBaris, awalBaris + PAGE_SIZE));
	let akhirBaris = $derived(Math.min(awalBaris + pagedMitra.length, totalItems));
	let previewMitra = $derived(
		previewId ? (mitraList.find((mitra) => mitra.id === previewId) ?? null) : null
	);
	let previewStatus = $derived(
		previewMitra ? statusKontrak(previewMitra.kontrak, hariIni) : null
	);
	let ringkasan = $derived(hitungRingkasanMitra(mitraList, hariIni));

	$effect(() => {
		const timer = window.setInterval(() => {
			hariIni = getHariIniIso();
		}, 60_000);

		return () => window.clearInterval(timer);
	});

	$effect(() => {
		if (currentPage > totalPages) {
			currentPage = totalPages;
		} else if (currentPage < 1) {
			currentPage = 1;
		}
	});

	function handleQueryChange(value: string) {
		query = value;
		currentPage = 1;
	}

	function handleProgramFilterChange(value: FilterProgram) {
		programFilter = value;
		currentPage = 1;
	}

	function handleResetFilter() {
		query = '';
		programFilter = SEMUA_PROGRAM;
		currentPage = 1;
	}

	function handlePageChange(page: number) {
		currentPage = Math.min(Math.max(page, 1), totalPages);
	}

	function handleOpenTambah() {
		dialog = { type: 'tambah' };
	}

	function handleOpenEdit(mitra: MitraLokasi) {
		dialog = { type: 'edit', mitra };
	}

	function handleOpenDelete(mitra: MitraLokasi) {
		dialog = { type: 'hapus', mitra };
	}

	function handleOpenPerpanjang(mitra: MitraLokasi) {
		dialog = { type: 'perpanjang', mitra };
	}

	function handleLihatMoU(mitra: MitraLokasi) {
		if (statusKontrak(mitra.kontrak, hariIni) !== 'Aktif') return;

		const main = document.querySelector<HTMLElement>('main');
		listScrollTop = main?.scrollTop ?? 0;
		previewId = mitra.id;
		void tick().then(() => main?.scrollTo({ top: 0 }));
	}

	function handleClosePreview() {
		previewId = null;
		void tick().then(() => {
			document.querySelector<HTMLElement>('main')?.scrollTo({ top: listScrollTop });
		});
	}

	function handleCloseDialog() {
		dialog = { type: 'tutup' };
	}

	function handleSaveMitra(input: MitraLokasiInput) {
		if (dialog.type === 'edit') {
			const editedId = dialog.mitra.id;
			mitraList = mitraList.map((mitra) =>
				mitra.id === editedId
					? { ...mitra, ...input, id: editedId, kontrak: { ...input.kontrak } }
					: mitra
			);
		} else if (dialog.type === 'tambah') {
			mitraList = [
				{ ...input, id: generateMitraId(), kontrak: { ...input.kontrak } },
				...mitraList
			];
			query = '';
			programFilter = SEMUA_PROGRAM;
			currentPage = 1;
		}

		dialog = { type: 'tutup' };
	}

	function handleSavePerpanjang(kontrak: MitraKontrak) {
		if (dialog.type !== 'perpanjang') return;

		const mitraId = dialog.mitra.id;
		mitraList = mitraList.map((mitra) =>
			mitra.id === mitraId ? { ...mitra, kontrak: { ...kontrak } } : mitra
		);
		dialog = { type: 'tutup' };
	}

	function handleConfirmDelete() {
		if (dialog.type !== 'hapus') return;

		const deletedId = dialog.mitra.id;
		mitraList = mitraList.filter((mitra) => mitra.id !== deletedId);
		dialog = { type: 'tutup' };
	}
</script>

{#if TAMPILKAN_SURAT_MOU && previewId !== null}
	<MitraMoUViewer mitra={previewMitra} status={previewStatus} onKembali={handleClosePreview} />
{:else}
	<div class="mx-auto w-full max-w-7xl space-y-6">
		<div>
			<h2 class="text-xl font-bold text-[#6f4e37] sm:text-2xl">Manajemen Data Mitra</h2>
			<p class="mt-1 text-sm text-[#8c6b54]">
				Kelola data lokasi mitra PKL beserta program keahlian, koordinat, radius lokasi, dan
				kontrak kerja sama MoU.
			</p>
		</div>

		<MitraRingkasan {ringkasan} />

		<section
			class="min-w-0 space-y-4 rounded-xl border border-[#e6d9cc] bg-white p-4 shadow-sm sm:p-5 lg:p-6"
			aria-label="Data Mitra Lokasi"
		>
			<MitraToolbar
				{query}
				{programFilter}
				onQueryChange={handleQueryChange}
				onProgramFilterChange={handleProgramFilterChange}
				onTambah={handleOpenTambah}
			/>

			<MitraTable
				rows={pagedMitra}
				allRows={filteredMitra}
				hasAnyData={mitraList.length > 0}
				{totalItems}
				{halamanAktif}
				{totalPages}
				{awalBaris}
				{akhirBaris}
				{hariIni}
				onPageChange={handlePageChange}
				onEdit={handleOpenEdit}
				onPerpanjang={handleOpenPerpanjang}
				onDelete={handleOpenDelete}
				onLihatMoU={handleLihatMoU}
				onResetFilter={handleResetFilter}
			/>
		</section>

		<MitraFormDialog
			open={dialog.type === 'tambah' || dialog.type === 'edit'}
			mitra={dialog.type === 'edit' ? dialog.mitra : null}
			onSave={handleSaveMitra}
			onClose={handleCloseDialog}
		/>

		<MitraDeleteDialog
			open={dialog.type === 'hapus'}
			mitra={dialog.type === 'hapus' ? dialog.mitra : null}
			onConfirm={handleConfirmDelete}
			onClose={handleCloseDialog}
		/>

		<MitraPerpanjangDialog
			open={dialog.type === 'perpanjang'}
			mitra={dialog.type === 'perpanjang' ? dialog.mitra : null}
			{hariIni}
			onSave={handleSavePerpanjang}
			onClose={handleCloseDialog}
		/>
	</div>
{/if}
