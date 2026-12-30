<script lang="ts">
	import type {
		NotifikasiAksi,
		NotifikasiGrupBelumVerifikasi,
		NotifikasiKontrakKedaluwarsa
	} from '../types.ts';

	const NAMA_BULAN = [
		'Januari',
		'Februari',
		'Maret',
		'April',
		'Mei',
		'Juni',
		'Juli',
		'Agustus',
		'September',
		'Oktober',
		'November',
		'Desember'
	] as const;

	let { notifikasi }: { notifikasi: readonly NotifikasiAksi[] } = $props();

	let grupBelumVerifikasi = $derived(
		notifikasi.filter(
			(item): item is NotifikasiGrupBelumVerifikasi => item.jenis === 'grup-belum-verifikasi'
		)
	);

	let kontrakKedaluwarsa = $derived(
		notifikasi.filter(
			(item): item is NotifikasiKontrakKedaluwarsa => item.jenis === 'kontrak-kedaluwarsa'
		)
	);

	function formatTanggalIso(iso: string): string {
		const [tahun, bulan, hari] = iso.split('-').map(Number);
		if (!tahun || !bulan || !hari || bulan < 1 || bulan > 12) return iso;
		return `${hari} ${NAMA_BULAN[bulan - 1]} ${tahun}`;
	}
</script>

<section
	class="min-w-0 rounded-xl border border-[#e6d9cc] bg-white p-4 shadow-sm sm:p-5"
	aria-labelledby="notifikasi-aksi-title"
>
	<div class="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#e6d9cc] pb-2">
		<h3 id="notifikasi-aksi-title" class="text-base font-bold text-orange-500 sm:text-lg">
			Notifikasi Aksi
		</h3>
		<span
			class="inline-flex items-center rounded-full bg-orange-100 px-2 py-1 text-xs font-bold text-orange-600"
		>
			{notifikasi.length} perlu tindakan
		</span>
	</div>

	<div class="space-y-5">
		{#if grupBelumVerifikasi.length > 0}
			<div class="min-w-0 space-y-3">
				<div class="flex flex-wrap items-center justify-between gap-2">
					<h4 class="text-sm font-semibold text-[#6f4e37]">Pengajuan Grup PKL</h4>
					<span class="text-xs font-medium text-[#8c6b54]">
						{grupBelumVerifikasi.length} pengajuan
					</span>
				</div>

				<ul class="space-y-3">
					{#each grupBelumVerifikasi as item (item.id)}
						<li
							class="min-w-0 rounded-lg border border-[#e6d9cc] border-l-4 border-l-orange-500 bg-[#f4ebe1] p-3 sm:p-4"
						>
							<div
								class="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-start sm:justify-between"
							>
								<div class="min-w-0 flex-1 space-y-1">
									<div class="flex min-w-0 flex-wrap items-center gap-2">
										<p class="min-w-0 text-sm font-semibold break-words text-[#6f4e37]">
											{item.namaGrup}
										</p>
										<span
											class="inline-flex shrink-0 items-center rounded-full bg-orange-100 px-2 py-0.5 text-xs font-semibold text-orange-700"
										>
											Belum diverifikasi
										</span>
									</div>
									<p class="text-xs break-words text-[#8c6b54]">
										Program Keahlian: {item.programKeahlian}
									</p>
									<p class="text-xs break-words text-[#8c6b54]">Mitra: {item.namaMitra}</p>
									<p class="text-xs text-[#8c6b54]">
										Diajukan: {formatTanggalIso(item.diajukanPada)}
									</p>
								</div>

								<div
									class="flex w-full min-w-0 flex-col gap-2 sm:w-auto sm:shrink-0 sm:flex-row sm:flex-wrap"
								>
									<a
										href="/admin/grup-pkl"
										aria-label={`Verifikasi grup ${item.namaGrup}`}
										class="inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-orange-500 px-4 text-sm font-semibold text-white transition-colors hover:bg-orange-600 focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 focus-visible:outline-none sm:w-auto"
									>
										Verifikasi
									</a>
								</div>
							</div>
						</li>
					{/each}
				</ul>
			</div>
		{/if}

		{#if kontrakKedaluwarsa.length > 0}
			<div class="min-w-0 space-y-3">
				<div class="flex flex-wrap items-center justify-between gap-2">
					<h4 class="text-sm font-semibold text-[#6f4e37]">Kontrak Mitra Lokasi</h4>
					<span class="text-xs font-medium text-[#8c6b54]">
						{kontrakKedaluwarsa.length} mitra
					</span>
				</div>

				<ul class="space-y-3">
					{#each kontrakKedaluwarsa as item (item.id)}
						<li
							class="min-w-0 rounded-lg border border-[#e6d9cc] border-l-4 border-l-red-500 bg-[#f4ebe1] p-3 sm:p-4"
						>
							<div
								class="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-start sm:justify-between"
							>
								<div class="min-w-0 flex-1 space-y-1">
									<div class="flex min-w-0 flex-wrap items-center gap-2">
										<p class="min-w-0 text-sm font-semibold break-words text-[#6f4e37]">
											{item.namaMitra}
										</p>
										<span
											class="inline-flex shrink-0 items-center rounded-full bg-red-100 px-2 py-0.5 text-xs font-semibold text-red-700"
										>
											Kedaluwarsa
										</span>
									</div>
									<p class="text-xs break-words text-[#8c6b54]">Alamat: {item.alamat}</p>
									<p class="text-xs text-[#8c6b54]">
										Berakhir: {formatTanggalIso(item.berakhirPada)}
									</p>
								</div>

								<div
									class="flex w-full min-w-0 flex-col gap-2 sm:w-auto sm:shrink-0 sm:flex-row sm:flex-wrap"
								>
									<a
										href="/admin/mitra-lokasi"
										aria-label={`Perpanjang kontrak ${item.namaMitra}`}
										class="inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-orange-500 px-4 text-sm font-semibold text-white transition-colors hover:bg-orange-600 focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 focus-visible:outline-none sm:w-auto"
									>
										Perpanjang kontrak
									</a>
									<a
										href="/admin/mitra-lokasi"
										aria-label={`Hapus mitra ${item.namaMitra}`}
										class="inline-flex min-h-11 w-full items-center justify-center rounded-lg border border-red-200 bg-white px-4 text-sm font-medium text-red-700 transition-colors hover:bg-red-100 focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 focus-visible:outline-none sm:w-auto"
									>
										Hapus mitra
									</a>
								</div>
							</div>
						</li>
					{/each}
				</ul>
			</div>
		{/if}
	</div>
</section>
