<script lang="ts">
	import IzinSakitDialog from './izin_sakit_dialog.svelte';
	import LiveClock from './live_clock.svelte';
	import LocationPermissionDialog from './location_permission_dialog.svelte';
	import { statusDetailClass, statusKartuClass } from '#lib/features/student/presensi/constants.ts';
	import {
		catatIzinSakit,
		catatPresensiMasuk,
		catatPresensiPulang,
		presensiState
	} from '#lib/features/student/presensi/stores/presensi.svelte.ts';
	import { StatusPresensi, type BuktiPresensi } from '#lib/features/student/presensi/types.ts';
	import {
		cekIzinLokasi,
		formatLokasi,
		mintaLokasi
	} from '#lib/features/student/presensi/utils/geolocation.ts';
	import { statusEfektif } from '#lib/features/student/presensi/utils/status.ts';
	import {
		DURASI_MINIMAL_MENIT,
		JAM_BATAS_PRESENSI,
		JAM_BUKA_PRESENSI,
		JAM_BUKA_PULANG,
		JAM_KERJA,
		durasiMenit,
		formatDurasi,
		jamWita,
		menitWita,
		parseJamMenit,
		statusJendelaPresensi,
		statusJendelaPulang,
		tanggalWita
	} from '#lib/features/student/presensi/utils/waktu.ts';

	type AksiPresensi = 'masuk' | 'pulang';
	type LangkahState = 'selesai' | 'aktif' | 'menunggu';

	const langkahKelas: Record<LangkahState, string> = {
		selesai: 'border-green-500 bg-green-50 text-green-800',
		aktif: 'border-orange-500 bg-orange-50 text-orange-800',
		menunggu: 'border-[#e6d9cc] bg-slate-50 text-[#6f4e37]/60'
	};

	let now = $state<Date | null>(null);
	let memeriksaIzin = $state(false);
	let memuatLokasi = $state(false);
	let pesanErrorLokasi = $state('');
	let pesanErrorAksi = $state('');
	let dialogLokasi = $state(false);
	let dialogIzinSakit = $state(false);
	let aksiMenunggu = $state<AksiPresensi | null>(null);

	$effect(() => {
		now = new Date();
		const interval = setInterval(() => {
			now = new Date();
		}, 1000);
		return () => clearInterval(interval);
	});

	let jendela = $derived(now ? statusJendelaPresensi(now) : null);
	let jendelaPulang = $derived(now ? statusJendelaPulang(now) : null);
	let kunciHariIni = $derived(now ? tanggalWita(now) : null);
	let hariIni = $derived(
		kunciHariIni
			? presensiState.riwayat.find((baris) => baris.tanggal === kunciHariIni)
			: undefined
	);
	let statusTampil = $derived.by(() => {
		if (!presensiState.siap || !now) return null;
		if (hariIni) return statusEfektif(hariIni, now);
		return jendela === 'ditutup' ? StatusPresensi.Alpa : null;
	});
	let kartuClass = $derived(statusTampil ? statusKartuClass[statusTampil] : '');
	let detailClass = $derived(statusTampil ? statusDetailClass[statusTampil] : '');
	let sibuk = $derived(memeriksaIzin || memuatLokasi);
	let bisaMasuk = $derived(
		jendela === 'dibuka' && !hariIni && presensiState.siap && !sibuk
	);
	let bisaPulang = $derived(
		jendelaPulang === 'dibuka' &&
			statusTampil === StatusPresensi.PresensiMasuk &&
			presensiState.siap &&
			!sibuk
	);
	let bisaIzinSakit = $derived(
		jendela === 'dibuka' && !hariIni && presensiState.siap && !sibuk
	);
	let durasiHadir = $derived(
		hariIni ? durasiMenit(hariIni.jamMasuk, hariIni.jamPulang) : null
	);
	let durasiHadirTeks = $derived(
		durasiHadir !== null && durasiHadir >= 0 ? formatDurasi(durasiHadir) : null
	);
	let durasiBerjalan = $derived.by(() => {
		if (!now || statusTampil !== StatusPresensi.PresensiMasuk || !hariIni?.jamMasuk) {
			return null;
		}

		const masuk = parseJamMenit(hariIni.jamMasuk);
		if (masuk === null) return null;
		return menitWita(now) - masuk;
	});
	let durasiMaksimal = $derived.by(() => {
		if (statusTampil !== StatusPresensi.PresensiMasuk || !hariIni?.jamMasuk) {
			return null;
		}

		const masuk = parseJamMenit(hariIni.jamMasuk);
		if (masuk === null) return null;
		return Math.max(0, 15 * 60 - 1 - masuk);
	});
	let hadirMustahil = $derived(
		durasiMaksimal !== null && durasiMaksimal < DURASI_MINIMAL_MENIT
	);
	let peringatanDurasi = $derived(
		jendelaPulang === 'dibuka' &&
			durasiBerjalan !== null &&
			durasiBerjalan >= 0 &&
			durasiBerjalan < DURASI_MINIMAL_MENIT
	);

	let stepMasukSelesai = $derived(Boolean(hariIni?.jamMasuk));
	let stepPulangSelesai = $derived(Boolean(hariIni?.jamPulang));
	let stepHadirSelesai = $derived(statusTampil === StatusPresensi.Hadir);

	function hitungLangkahMasuk(): LangkahState {
		if (stepMasukSelesai) return 'selesai';
		return statusTampil === null && jendela === 'dibuka' ? 'aktif' : 'menunggu';
	}

	function hitungLangkahPulang(): LangkahState {
		if (stepPulangSelesai) return 'selesai';
		if (
			statusTampil === StatusPresensi.PresensiMasuk ||
			statusTampil === StatusPresensi.PresensiPulang
		) {
			return 'aktif';
		}
		return 'menunggu';
	}

	function hitungLangkahHadir(): LangkahState {
		if (stepHadirSelesai) return 'selesai';
		return statusTampil === StatusPresensi.PresensiPulang ? 'aktif' : 'menunggu';
	}

	let langkahMasuk = $derived(hitungLangkahMasuk());
	let langkahPulang = $derived(hitungLangkahPulang());
	let langkahHadir = $derived(hitungLangkahHadir());

	async function handlePresensi(aksi: AksiPresensi) {
		if (sibuk) return;
		if (aksi === 'masuk' && !bisaMasuk) return;
		if (aksi === 'pulang' && !bisaPulang) return;

		aksiMenunggu = aksi;
		memeriksaIzin = true;
		pesanErrorLokasi = '';
		pesanErrorAksi = '';

		const statusIzin = await cekIzinLokasi();
		memeriksaIzin = false;

		if (statusIzin === 'granted') {
			await prosesLokasi(aksi);
			return;
		}

		if (statusIzin === 'denied') {
			pesanErrorLokasi =
				'Akses lokasi diblokir. Buka pengaturan izin situs di browser, aktifkan Location, lalu coba lagi.';
		} else if (statusIzin === 'tidak_didukung') {
			pesanErrorLokasi =
				'Browser ini tidak mendukung akses lokasi. Gunakan browser modern melalui koneksi HTTPS.';
		}

		dialogLokasi = true;
	}

	async function prosesLokasi(aksi: AksiPresensi) {
		if (memuatLokasi) return;

		memuatLokasi = true;
		pesanErrorLokasi = '';
		pesanErrorAksi = '';

		const hasil = await mintaLokasi();
		memuatLokasi = false;

		if (!hasil.ok) {
			pesanErrorLokasi = hasil.pesan;
			dialogLokasi = true;
			return;
		}

		const waktu = new Date();
		const berhasil =
			aksi === 'masuk'
				? catatPresensiMasuk({ jam: jamWita(waktu), lokasi: hasil.lokasi }, waktu)
				: catatPresensiPulang({ jam: jamWita(waktu), lokasi: hasil.lokasi }, waktu);

		if (!berhasil) {
			pesanErrorAksi = pesanPenolakan(aksi, waktu);
			dialogLokasi = false;
			aksiMenunggu = null;
			return;
		}

		pesanErrorAksi = '';
		now = waktu;
		dialogLokasi = false;
		aksiMenunggu = null;
	}

	function pesanPenolakan(aksi: AksiPresensi, waktu: Date): string {
		if (aksi === 'masuk') {
			const jendela = statusJendelaPresensi(waktu);
			if (jendela === 'hari_libur') {
				return `Presensi masuk tidak dapat dilakukan pada hari libur. Presensi hanya Senin sampai Jumat pukul ${JAM_KERJA}.`;
			}
			if (jendela === 'belum_dibuka') {
				return `Presensi masuk baru dibuka pukul ${JAM_BUKA_PRESENSI}.`;
			}
			if (jendela === 'ditutup') {
				return `Presensi masuk sudah ditutup pukul ${JAM_BATAS_PRESENSI}.`;
			}
			return 'Presensi masuk hari ini sudah tercatat.';
		}

		const jendela = statusJendelaPulang(waktu);
		if (jendela === 'hari_libur') {
			return `Presensi pulang tidak dapat dilakukan pada hari libur. Presensi hanya Senin sampai Jumat pukul ${JAM_KERJA}.`;
		}
		if (jendela === 'belum_dibuka') {
			return `Presensi pulang baru dibuka pukul ${JAM_BUKA_PULANG}.`;
		}
		if (jendela === 'ditutup') {
			return `Presensi pulang sudah ditutup pukul ${JAM_BATAS_PRESENSI}.`;
		}
		return 'Presensi pulang memerlukan presensi masuk pada hari yang sama.';
	}

	function simpanIzinSakit(
		status: StatusPresensi.Izin | StatusPresensi.Sakit,
		bukti: BuktiPresensi
	): string | null {
		const waktu = new Date();

		if (!catatIzinSakit(status, bukti, waktu)) {
			const jendela = statusJendelaPresensi(waktu);
			if (jendela === 'hari_libur') {
				return `Pengajuan hanya dapat dilakukan pada hari kerja, Senin sampai Jumat, pukul ${JAM_KERJA}.`;
			}
			if (jendela === 'belum_dibuka') {
				return `Pengajuan baru dibuka pukul ${JAM_BUKA_PRESENSI}.`;
			}
			if (jendela === 'ditutup') {
				return `Pengajuan sudah ditutup pukul ${JAM_BATAS_PRESENSI}.`;
			}
			return 'Presensi hari ini sudah tercatat. Pengajuan tidak dapat dilakukan.';
		}

		now = waktu;
		dialogIzinSakit = false;
		return null;
	}
</script>

<div class="rounded-xl border border-[#e6d9cc] bg-white p-4 shadow-sm sm:p-6">
	<ol class="mb-5 grid grid-cols-1 gap-2 sm:grid-cols-3" aria-label="Tahapan presensi">
		<li
			class="flex items-center gap-3 rounded-lg border p-3 {langkahKelas[langkahMasuk]}"
			aria-current={langkahMasuk === 'aktif' ? 'step' : undefined}
		>
			<span
				class="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-current text-xs font-bold"
			>
				{#if stepMasukSelesai}✓{:else}1{/if}
			</span>
			<div class="min-w-0">
				<p class="text-sm font-semibold">Presensi Masuk</p>
				<p class="truncate text-xs opacity-80">
					{#if hariIni?.jamMasuk}
						{hariIni.jamMasuk}
					{:else if jendela === 'hari_libur'}
						Hari libur
					{:else}
						Belum tercatat
					{/if}
				</p>
			</div>
		</li>
		<li
			class="flex items-center gap-3 rounded-lg border p-3 {langkahKelas[langkahPulang]}"
			aria-current={langkahPulang === 'aktif' ? 'step' : undefined}
		>
			<span
				class="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-current text-xs font-bold"
			>
				{#if stepPulangSelesai}✓{:else}2{/if}
			</span>
			<div class="min-w-0">
				<p class="text-sm font-semibold">Presensi Pulang</p>
				<p class="truncate text-xs opacity-80">
					{#if hariIni?.jamPulang}
						{hariIni.jamPulang}
					{:else if jendelaPulang === 'hari_libur'}
						Hari libur
					{:else if jendelaPulang === 'belum_dibuka'}
						Dibuka pukul {JAM_BUKA_PULANG}
					{:else}
						Belum tercatat
					{/if}
				</p>
			</div>
		</li>
		<li
			class="flex items-center gap-3 rounded-lg border p-3 {langkahKelas[langkahHadir]}"
			aria-current={langkahHadir === 'aktif' ? 'step' : undefined}
		>
			<span
				class="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-current text-xs font-bold"
			>
				{#if stepHadirSelesai}✓{:else}3{/if}
			</span>
			<div class="min-w-0">
				<p class="text-sm font-semibold">Hadir</p>
				<p class="truncate text-xs opacity-80">
					{#if stepHadirSelesai}
						Final
					{:else if jendela === 'hari_libur'}
						Tidak berlaku
					{:else if statusTampil === StatusPresensi.PresensiPulang}
						Menunggu pukul {JAM_BATAS_PRESENSI}
					{:else if statusTampil === StatusPresensi.Izin || statusTampil === StatusPresensi.Sakit}
						Tidak berlaku
					{:else if statusTampil === StatusPresensi.Alpa}
						Tidak tercapai
					{:else}
						Belum final
					{/if}
				</p>
			</div>
		</li>
	</ol>

	<div class="flex flex-col justify-center gap-4">
		{#if pesanErrorAksi}
			<div class="rounded-lg border-l-4 border-red-500 bg-red-50 p-3 text-sm text-red-700" role="alert">
				{pesanErrorAksi}
			</div>
		{/if}

		{#if statusTampil}
			<div class="rounded-lg border-l-4 p-4 {kartuClass}" role="status">
				<p class="flex items-center gap-2 font-medium">
					{#if statusTampil === StatusPresensi.PresensiMasuk}
						<svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a2 2 0 01-2 2H6a2 2 0 01-2-2V7a2 2 0 012-2h7a2 2 0 012 2v1" />
						</svg>
					{:else if statusTampil === StatusPresensi.PresensiPulang}
						<svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a2 2 0 01-2 2H6a2 2 0 01-2-2V7a2 2 0 012-2h5a2 2 0 012 2v1" />
						</svg>
					{:else if statusTampil === StatusPresensi.Hadir}
						<svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
						</svg>
					{:else if statusTampil === StatusPresensi.Izin}
						<svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-3-3v6m5 5H7a2 2 0 01-2-2V7a2 2 0 012-2h10a2 2 0 012 2v10a2 2 0 01-2 2z" />
						</svg>
					{:else if statusTampil === StatusPresensi.Sakit}
						<svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
						</svg>
					{:else}
						<svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
						</svg>
					{/if}
					{statusTampil}
				</p>

				<p class="mt-1 text-sm {detailClass}">
					{#if statusTampil === StatusPresensi.PresensiMasuk}
						Presensi masuk tercatat pukul <strong>{hariIni?.jamMasuk}</strong> {#if hariIni?.lokasiMasuk}di lokasi <strong>{formatLokasi(hariIni.lokasiMasuk)}</strong>{/if}. Presensi pulang dibuka pukul {JAM_BUKA_PULANG} dan ditutup pukul {JAM_BATAS_PRESENSI}.
					{:else if statusTampil === StatusPresensi.PresensiPulang}
						Presensi pulang tercatat pukul <strong>{hariIni?.jamPulang}</strong>. Status akhir ditetapkan setelah pukul {JAM_BATAS_PRESENSI}.
					{:else if statusTampil === StatusPresensi.Hadir}
						Presensi lengkap. Masuk <strong>{hariIni?.jamMasuk}</strong>, pulang <strong>{hariIni?.jamPulang}</strong> {#if durasiHadirTeks}dengan durasi <strong>{durasiHadirTeks}</strong>{/if}.
					{:else if statusTampil === StatusPresensi.Izin}
						Izin diajukan pada jam <strong>{hariIni?.jamPengajuan}</strong> {#if hariIni?.bukti}dengan bukti <strong>{hariIni.bukti.nama}</strong>{/if}.
					{:else if statusTampil === StatusPresensi.Sakit}
						Surat sakit dicatat pada jam <strong>{hariIni?.jamPengajuan}</strong> {#if hariIni?.bukti}dengan bukti <strong>{hariIni.bukti.nama}</strong>{/if}.
					{:else if hariIni?.jamMasuk && hariIni?.jamPulang}
						Durasi presensi hanya <strong>{durasiHadirTeks ?? 'kurang dari 2 jam'}</strong>. Status kehadiran hari ini tercatat Alpa.
					{:else if hariIni?.jamMasuk}
						Presensi masuk tercatat, tetapi presensi pulang tidak dilakukan hingga pukul {JAM_BATAS_PRESENSI}. Status kehadiran hari ini tercatat Alpa.
					{:else}
						Tidak ada presensi hingga pukul {JAM_BATAS_PRESENSI}. Status kehadiran hari ini tercatat Alpa.
					{/if}
				</p>
			</div>
		{/if}

		{#if statusTampil === null}
			<div class="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
				<button
					type="button"
					onclick={() => handlePresensi('masuk')}
					disabled={!bisaMasuk}
					class="w-full rounded-lg bg-orange-500 px-6 py-3 font-semibold text-white transition-colors hover:bg-orange-600 active:scale-95 disabled:cursor-not-allowed disabled:bg-orange-300 sm:w-auto"
				>
					{memuatLokasi ? 'Mendeteksi lokasi...' : 'Presensi Masuk'}
				</button>
				<button
					type="button"
					onclick={() => (dialogIzinSakit = true)}
					disabled={!bisaIzinSakit}
					class="w-full rounded-lg border border-[#e6d9cc] bg-white px-6 py-3 font-semibold text-[#6f4e37] transition-colors hover:bg-[#f4ebe1] active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
				>
					Izin / Sakit
				</button>
			</div>
			<p class="text-sm text-[#6f4e37]/70">
				{#if !presensiState.siap || jendela === null}
					Memuat status presensi...
				{:else if jendela === 'hari_libur'}
					Hari libur. Presensi dan Izin/Sakit hanya dapat dilakukan Senin sampai Jumat pukul {JAM_KERJA}.
				{:else if jendela === 'belum_dibuka'}
					Presensi dan Izin/Sakit dibuka pukul {JAM_BUKA_PRESENSI}.
				{:else if jendela === 'ditutup'}
					Presensi dan Izin/Sakit sudah ditutup pukul {JAM_BATAS_PRESENSI}.
				{:else}
					Silakan lakukan presensi masuk sebelum pukul {JAM_BATAS_PRESENSI}. Izin/Sakit dapat diajukan pada jam yang sama.
				{/if}
			</p>
		{:else if statusTampil === StatusPresensi.PresensiMasuk}
			<div class="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
				<button
					type="button"
					onclick={() => handlePresensi('pulang')}
					disabled={!bisaPulang}
					class="w-full rounded-lg bg-orange-500 px-6 py-3 font-semibold text-white transition-colors hover:bg-orange-600 active:scale-95 disabled:cursor-not-allowed disabled:bg-orange-300 sm:w-auto"
				>
					{memuatLokasi ? 'Mendeteksi lokasi...' : 'Presensi Pulang'}
				</button>
			</div>
			<p class="text-sm text-[#6f4e37]/70">
				Presensi pulang dibuka pukul {JAM_BUKA_PULANG} dan ditutup pukul {JAM_BATAS_PRESENSI}. Status Hadir memerlukan durasi minimal 2 jam.
			</p>
			{#if hadirMustahil && durasiMaksimal !== null}
				<p class="rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-800">
					Durasi maksimal sampai pukul {JAM_BATAS_PRESENSI} hanya {formatDurasi(durasiMaksimal)}. Status Hadir tidak dapat dicapai dan presensi akan tercatat Alpa.
				</p>
			{:else if peringatanDurasi && durasiBerjalan !== null}
				<p class="rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm text-amber-800">
					Durasi baru {formatDurasi(durasiBerjalan)}. Pulang sekarang akan tercatat Alpa.
				</p>
			{/if}
		{/if}
	</div>

	<LiveClock />
</div>

<LocationPermissionDialog
	open={dialogLokasi}
	memuat={memuatLokasi}
	pesanError={pesanErrorLokasi}
	onIzinkan={() => {
		if (aksiMenunggu) void prosesLokasi(aksiMenunggu);
	}}
	onTutup={() => {
		if (memuatLokasi) return;
		dialogLokasi = false;
		aksiMenunggu = null;
	}}
/>

<IzinSakitDialog
	open={dialogIzinSakit}
	onSimpan={simpanIzinSakit}
	onTutup={() => (dialogIzinSakit = false)}
/>
