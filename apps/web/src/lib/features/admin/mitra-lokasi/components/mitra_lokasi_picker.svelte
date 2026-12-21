<script lang="ts">
	import { onDestroy, tick } from 'svelte';
	import { getPetaConfig } from '#lib/config/public_env.ts';
	import {
		PETA_MAKASSAR,
		PETA_ZOOM_AWAL,
		PETA_ZOOM_HASIL_PENCARIAN
	} from '../constants.ts';
	import type { MitraKoordinat, MitraLokasiSelection } from '../types.ts';
	import { hitungBoundingBoxLingkaran, parseRentangRadius } from '../utils/geofence.ts';
	import { createPetaProvider } from '../peta/index.ts';
	import { bulatkanKoordinat } from '../peta/koordinat.ts';
	import {
		DAFTAR_LAYER,
		PETA_LAYER_LABELS,
		type HasilPencarianAlamat,
		type PetaController,
		type PetaLayer,
		type PetaProvider,
		type PetaStatus
	} from '../peta/types.ts';

	const BATAS_MIN_KARAKTER_PENCARIAN = 3;
	const JEDA_PENCARIAN_MS = 400;

	let {
		open,
		koordinat,
		radiusMinMeter,
		radiusMaxMeter,
		onApply,
		onClose
	}: {
		open: boolean;
		koordinat: MitraKoordinat | null;
		radiusMinMeter: string;
		radiusMaxMeter: string;
		onApply: (selection: MitraLokasiSelection) => void;
		onClose: () => void;
	} = $props();

	const petaConfig = getPetaConfig();
	const apiKey = petaConfig.apiKey;

	let dialogEl = $state<HTMLDialogElement>();
	let mapContainerEl = $state<HTMLDivElement>();
	let searchInputEl = $state<HTMLInputElement>();

	let draftKoordinat = $state<MitraKoordinat>({ ...PETA_MAKASSAR });
	let draftRadiusMin = $state('');
	let draftRadiusMax = $state('');
	let layerAktif = $state<PetaLayer>('hybrid');
	let petaStatus = $state<PetaStatus>({ state: 'loading' });

	let searchQuery = $state('');
	let searchResults = $state<HasilPencarianAlamat[]>([]);
	let searchLoading = $state(false);
	let searchError = $state('');
	let sudahMencari = $state(false);
	let hasilTerpilihLabel = $state<string | null>(null);
	let hasilDisunting = $state(false);

	let rentangRadius = $derived(parseRentangRadius(draftRadiusMin, draftRadiusMax));
	let boundingBox = $derived(
		rentangRadius ? hitungBoundingBoxLingkaran(draftKoordinat, rentangRadius.max) : null
	);
	let petaSiap = $derived(petaStatus.state === 'ready');
	let petaGagalDimuat = $derived(petaStatus.state === 'error');

	let providerPromise: Promise<PetaProvider> | undefined;
	let controller: PetaController | undefined;
	let sesiPeta = 0;
	let searchTimer: ReturnType<typeof setTimeout> | undefined;
	let searchAbort: AbortController | undefined;
	let searchSeq = 0;

	$effect(() => {
		if (!dialogEl) return;

		if (open && !dialogEl.open) {
			bukaDialog();
		} else if (!open && dialogEl.open) {
			dialogEl.close();
		}
	});

	$effect(() => {
		const rentang = parseRentangRadius(draftRadiusMin, draftRadiusMax);
		controller?.setRadius(rentang?.min ?? null, rentang?.max ?? null);
	});

	onDestroy(() => {
		if (searchTimer !== undefined) clearTimeout(searchTimer);
		searchAbort?.abort();
		sesiPeta += 1;
		controller?.destroy();
		controller = undefined;
	});

	function bukaDialog() {
		hentikanPermintaanPencarian();
		draftKoordinat = koordinat ? bulatkanKoordinat(koordinat) : { ...PETA_MAKASSAR };
		draftRadiusMin = radiusMinMeter;
		draftRadiusMax = radiusMaxMeter;
		layerAktif = 'hybrid';
		searchQuery = '';
		searchResults = [];
		searchError = '';
		sudahMencari = false;
		hasilTerpilihLabel = null;
		hasilDisunting = false;

		dialogEl?.showModal();
		void tick().then(() => {
			if (!open || !dialogEl?.open) return;
			searchInputEl?.focus();
			if (apiKey) void inisialisasiPeta();
		});
	}

	function requestClose() {
		dialogEl?.close();
	}

	function handleDialogClose() {
		hentikanPermintaanPencarian();
		bersihkanPeta();
		onClose();
	}

	function hentikanPermintaanPencarian() {
		if (searchTimer !== undefined) {
			clearTimeout(searchTimer);
			searchTimer = undefined;
		}
		searchAbort?.abort();
		searchAbort = undefined;
		searchSeq += 1;
		searchLoading = false;
	}

	function bersihkanPeta() {
		sesiPeta += 1;
		controller?.destroy();
		controller = undefined;
		petaStatus = { state: 'loading' };
	}

	function pastikanProvider(): Promise<PetaProvider> {
		if (!providerPromise) {
			providerPromise = createPetaProvider(petaConfig).catch((error) => {
				providerPromise = undefined;
				throw error;
			});
		}

		return providerPromise;
	}

	async function inisialisasiPeta() {
		if (!apiKey || !mapContainerEl || !dialogEl?.open) return;

		bersihkanPeta();
		const sesi = sesiPeta;

		try {
			const provider = await pastikanProvider();
			if (sesi !== sesiPeta || !dialogEl?.open || !mapContainerEl) return;

			const controllerBaru = provider.createMap({
				onKoordinatBerubah: (koordinatBaru) => {
					if (sesi !== sesiPeta) return;
					terapkanKoordinat(koordinatBaru, { setMarker: false, tandaiManual: true });
				},
				onStatusBerubah: (status) => {
					if (sesi !== sesiPeta) return;
					petaStatus = status;
				}
			});
			controller = controllerBaru;

			const rentang = parseRentangRadius(draftRadiusMin, draftRadiusMax);
			await controllerBaru.mount(mapContainerEl, {
				koordinat: { ...draftKoordinat },
				layer: layerAktif,
				radiusMin: rentang?.min ?? null,
				radiusMax: rentang?.max ?? null,
				zoom: PETA_ZOOM_AWAL
			});
			if (sesi !== sesiPeta) controllerBaru.destroy();
		} catch {
			if (sesi !== sesiPeta) return;

			controller?.destroy();
			controller = undefined;
			petaStatus = { state: 'error', reason: 'unknown' };
		}
	}

	function gantiLayer(layer: PetaLayer) {
		if (layer === layerAktif) return;

		layerAktif = layer;
		controller?.setLayer(layer);
	}

	function cobaLagiPeta() {
		if (controller) {
			void controller.retry();
			return;
		}

		void inisialisasiPeta();
	}

	function terapkanKoordinat(
		koordinatBaru: MitraKoordinat,
		opsi: { setMarker?: boolean; tandaiManual?: boolean; zoom?: number } = {}
	) {
		draftKoordinat = koordinatBaru;
		if (opsi.setMarker !== false) controller?.setMarker(koordinatBaru);
		if (opsi.tandaiManual && hasilTerpilihLabel) hasilDisunting = true;
		if (opsi.zoom !== undefined) controller?.setView(koordinatBaru, opsi.zoom);
	}

	function handleSearchInput(value: string) {
		searchQuery = value;
		hentikanPermintaanPencarian();
		searchResults = [];
		searchError = '';
		sudahMencari = false;
		hasilTerpilihLabel = null;
		hasilDisunting = false;

		const query = value.trim();
		if (query.length < BATAS_MIN_KARAKTER_PENCARIAN) return;

		searchTimer = setTimeout(() => {
			searchTimer = undefined;
			void jalankanPencarian(query);
		}, JEDA_PENCARIAN_MS);
	}

	function handleSearchSubmit() {
		const query = searchQuery.trim();
		if (query.length < BATAS_MIN_KARAKTER_PENCARIAN) {
			searchInputEl?.focus();
			return;
		}

		hentikanPermintaanPencarian();
		void jalankanPencarian(query);
	}

	async function jalankanPencarian(query: string) {
		hentikanPermintaanPencarian();
		const abortController = new AbortController();
		searchAbort = abortController;
		const seq = searchSeq;
		searchLoading = true;
		searchError = '';

		try {
			const provider = await pastikanProvider();
			if (seq !== searchSeq || abortController.signal.aborted) return;

			const pusat = controller?.getCenter() ?? draftKoordinat;
			const hasil = await provider.cariAlamat(query, {
				signal: abortController.signal,
				proximity: pusat
			});
			if (seq !== searchSeq) return;

			searchResults = hasil;
			sudahMencari = true;
		} catch {
			if (abortController.signal.aborted || seq !== searchSeq) return;

			searchResults = [];
			sudahMencari = true;
			searchError =
				'Pencarian alamat gagal. Periksa koneksi lalu coba lagi, atau pilih titik langsung di peta.';
		} finally {
			if (seq === searchSeq) searchLoading = false;
		}
	}

	function pilihHasil(hasil: HasilPencarianAlamat) {
		hentikanPermintaanPencarian();
		searchQuery = hasil.label;
		searchResults = [];
		searchError = '';
		sudahMencari = false;
		hasilTerpilihLabel = hasil.label;
		hasilDisunting = false;

		terapkanKoordinat(bulatkanKoordinat({ latitude: hasil.latitude, longitude: hasil.longitude }), {
			setMarker: true,
			zoom: PETA_ZOOM_HASIL_PENCARIAN
		});
		searchInputEl?.blur();
	}

	function handleApply() {
		if (!apiKey || !petaSiap || petaGagalDimuat || !rentangRadius) return;

		onApply({
			koordinat: { ...draftKoordinat },
			radiusMinMeter: String(rentangRadius.min),
			radiusMaxMeter: String(rentangRadius.max)
		});
		requestClose();
	}
</script>

<dialog
	bind:this={dialogEl}
	aria-labelledby="mitra-lokasi-picker-title"
	onclose={handleDialogClose}
	oncancel={(event) => {
		event.preventDefault();
		requestClose();
	}}
	onclick={(event) => {
		if (event.target === dialogEl) requestClose();
	}}
	class="m-auto max-h-[90dvh] w-[calc(100%_-_2rem)] max-w-3xl overflow-hidden rounded-xl border border-[#e6d9cc] bg-white p-0 text-[#6f4e37] shadow-2xl backdrop:bg-[#6f4e37]/50 backdrop:backdrop-blur-sm"
>
	<div class="flex max-h-[90dvh] flex-col">
		<div class="flex items-center justify-between gap-3 border-b border-[#e6d9cc] p-4 sm:p-5">
			<h2 id="mitra-lokasi-picker-title" class="min-w-0 text-lg font-bold text-[#6f4e37]">
				Pilih Lokasi di Peta
			</h2>
			<button
				type="button"
				onclick={requestClose}
				aria-label="Tutup pemilih lokasi"
				class="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-[#6f4e37]/60 transition-colors hover:bg-orange-50 hover:text-orange-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
			>
				<svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M6 18L18 6M6 6l12 12"
					/>
				</svg>
			</button>
		</div>

		<div class="min-h-0 flex-1 space-y-4 overflow-y-auto p-4 sm:p-5">
			{#if !apiKey}
				<div
					role="alert"
					class="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"
				>
					<p class="font-semibold">Peta belum dapat digunakan.</p>
					<p class="mt-1 break-words">
						Konfigurasikan <code class="font-mono text-xs">{petaConfig.configHint}</code> pada
						environment aplikasi untuk mengaktifkan peta, pencarian alamat, dan citra satelit.
					</p>
				</div>
			{:else}
				<div class="space-y-2">
					<label for="mitra-peta-cari" class="block text-sm font-medium text-[#6f4e37]">
						Cari alamat atau nama tempat
					</label>
					<input
						bind:this={searchInputEl}
						id="mitra-peta-cari"
						type="search"
						value={searchQuery}
						oninput={(event) => handleSearchInput(event.currentTarget.value)}
						onkeydown={(event) => {
							if (event.key === 'Enter') {
								event.preventDefault();
								handleSearchSubmit();
							}
						}}
						placeholder="Contoh: Jl. Perintis Kemerdekaan, Makassar"
						autocomplete="off"
						enterkeyhint="search"
						aria-describedby="mitra-peta-cari-bantuan"
						class="h-11 w-full rounded-lg border border-[#e6d9cc] bg-white px-3 text-base text-[#6f4e37] placeholder:text-[#6f4e37]/50 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/30 sm:text-sm"
					/>
					<p id="mitra-peta-cari-bantuan" class="text-xs text-[#8c6b54]">
						Ketik minimal 3 karakter untuk melihat saran alamat. Pilih hasil untuk memindahkan
						marker ke lokasi tersebut.
					</p>

					{#if searchLoading}
						<p class="text-sm text-[#8c6b54]" role="status">Mencari alamat...</p>
					{/if}

					{#if searchError}
						<p class="break-words text-sm text-red-600" role="alert">{searchError}</p>
					{/if}

					{#if !searchLoading && !searchError && sudahMencari && searchResults.length === 0}
						<p class="text-sm text-[#8c6b54]" role="status">
							Alamat tidak ditemukan. Coba kata kunci lain atau pilih titik langsung di peta.
						</p>
					{/if}

					{#if searchResults.length > 0}
						<div
							id="mitra-peta-hasil"
							class="max-h-52 overflow-y-auto rounded-lg border border-[#e6d9cc] bg-white"
						>
							<ul class="divide-y divide-[#e6d9cc]">
								{#each searchResults as hasil (hasil.id)}
									<li>
										<button
											type="button"
											onclick={() => pilihHasil(hasil)}
											class="flex min-h-11 w-full items-start gap-2 px-3 py-2 text-left text-sm text-[#6f4e37] transition-colors hover:bg-orange-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-orange-500"
										>
											<svg
												class="mt-0.5 h-4 w-4 shrink-0 text-orange-500"
												fill="none"
												stroke="currentColor"
												viewBox="0 0 24 24"
												aria-hidden="true"
											>
												<path
													stroke-linecap="round"
													stroke-linejoin="round"
													stroke-width="2"
													d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
												/>
												<path
													stroke-linecap="round"
													stroke-linejoin="round"
													stroke-width="2"
													d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
												/>
											</svg>
											<span class="min-w-0 break-words">{hasil.label}</span>
										</button>
									</li>
								{/each}
							</ul>
						</div>
					{/if}
				</div>

				<div class="space-y-2">
					<div class="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
						<p class="text-sm font-medium text-[#6f4e37]">Tampilan peta</p>
						<div
							class="grid w-full grid-cols-2 gap-2 sm:w-auto"
							role="group"
							aria-label="Pilih tampilan peta"
						>
							{#each DAFTAR_LAYER as layer (layer)}
								<button
									type="button"
									onclick={() => gantiLayer(layer)}
									aria-pressed={layerAktif === layer}
									class="min-h-11 rounded-lg border px-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 {layerAktif ===
									layer
										? 'border-orange-500 bg-orange-500 text-white'
										: 'border-[#e6d9cc] bg-white text-[#6f4e37] hover:bg-[#f4ebe1]'}"
								>
									{PETA_LAYER_LABELS[layer]}
								</button>
							{/each}
						</div>
					</div>

					{#if petaGagalDimuat}
						<div
							role="alert"
							class="flex flex-col gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700 sm:flex-row sm:items-center sm:justify-between"
						>
							<p class="min-w-0 break-words">
								Peta belum berhasil dimuat. Periksa koneksi internet lalu coba lagi.
							</p>
							<button
								type="button"
								onclick={cobaLagiPeta}
								class="min-h-11 shrink-0 rounded-lg border border-red-300 bg-white px-3 text-sm font-semibold text-red-700 transition-colors hover:bg-red-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2"
							>
								Coba Lagi
							</button>
						</div>
					{/if}

					<div
						class="relative isolate z-0 h-[260px] w-full min-w-0 overflow-hidden rounded-lg border border-[#e6d9cc] bg-slate-100 sm:h-[340px] lg:h-[400px]"
					>
						<div
							bind:this={mapContainerEl}
							class="mitra-peta h-full w-full"
							role="application"
							aria-label="Peta pemilihan lokasi mitra"
						></div>
					</div>

					<p class="text-xs text-[#8c6b54]">
						Pilih hasil pencarian atau klik peta untuk memindahkan marker. Geser marker untuk
						menyesuaikan titik gedung.
					</p>
				</div>

				<div
					class="grid grid-cols-1 gap-4 rounded-lg border border-[#e6d9cc] bg-slate-50 p-3 sm:grid-cols-2 sm:p-4"
				>
					<div class="min-w-0 sm:col-span-2">
						<p class="text-sm font-semibold text-[#6f4e37]">Koordinat Lokasi</p>
						<p class="mt-0.5 text-xs text-[#8c6b54]">Nilai mengikuti posisi marker di peta.</p>
						<dl class="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
							<div class="min-w-0 rounded-md border border-[#e6d9cc] bg-white px-3 py-2">
								<dt class="text-xs text-[#6f4e37]/70">Latitude</dt>
								<dd class="mt-0.5 break-all font-mono text-sm text-[#6f4e37]">
									{draftKoordinat.latitude.toFixed(6)}
								</dd>
							</div>
							<div class="min-w-0 rounded-md border border-[#e6d9cc] bg-white px-3 py-2">
								<dt class="text-xs text-[#6f4e37]/70">Longitude</dt>
								<dd class="mt-0.5 break-all font-mono text-sm text-[#6f4e37]">
									{draftKoordinat.longitude.toFixed(6)}
								</dd>
							</div>
						</dl>
						{#if hasilTerpilihLabel}
							<p class="mt-2 break-words text-xs text-[#6f4e37]/70">
								Hasil pencarian: {hasilTerpilihLabel}{#if hasilDisunting}
									· Titik disesuaikan manual{/if}
							</p>
						{/if}
					</div>

					<div class="min-w-0">
						<label for="mitra-peta-radius-min" class="mb-1 block text-sm font-medium text-[#6f4e37]">
							Radius Minimum (m)
						</label>
						<input
							id="mitra-peta-radius-min"
							type="number"
							min="1"
							step="1"
							inputmode="numeric"
							value={draftRadiusMin}
							oninput={(event) => (draftRadiusMin = event.currentTarget.value)}
							placeholder="75"
							class="h-11 w-full rounded-lg border border-[#e6d9cc] bg-white px-3 text-base text-[#6f4e37] placeholder:text-[#6f4e37]/50 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/30 sm:text-sm"
						/>
					</div>

					<div class="min-w-0">
						<label for="mitra-peta-radius-max" class="mb-1 block text-sm font-medium text-[#6f4e37]">
							Radius Maksimum (m)
						</label>
						<input
							id="mitra-peta-radius-max"
							type="number"
							min="1"
							step="1"
							inputmode="numeric"
							value={draftRadiusMax}
							oninput={(event) => (draftRadiusMax = event.currentTarget.value)}
							placeholder="150"
							class="h-11 w-full rounded-lg border border-[#e6d9cc] bg-white px-3 text-base text-[#6f4e37] placeholder:text-[#6f4e37]/50 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/30 sm:text-sm"
						/>
					</div>

					<div class="min-w-0 sm:col-span-2">
						{#if rentangRadius && boundingBox}
							<p class="text-xs text-[#6f4e37]/70">
								Lingkaran luar memakai radius maksimum {rentangRadius.max} m; lingkaran dalam memakai
								radius minimum {rentangRadius.min} m.
							</p>
							<p class="mt-1 break-words text-xs text-[#6f4e37]/70">
								Bounding box: lat {boundingBox.minLat.toFixed(6)} s.d. {boundingBox.maxLat.toFixed(6)},
								lng {boundingBox.minLng.toFixed(6)} s.d. {boundingBox.maxLng.toFixed(6)}
							</p>
						{:else if draftRadiusMin.trim() || draftRadiusMax.trim()}
							<p class="break-words text-xs text-red-600" role="alert">
								Radius harus berupa bilangan bulat positif dan radius maksimum tidak boleh lebih kecil
								dari radius minimum.
							</p>
						{:else}
							<p class="text-xs text-[#8c6b54]">
								Isi radius minimum dan maksimum untuk menampilkan lingkaran area.
							</p>
						{/if}
					</div>
				</div>
			{/if}
		</div>

		<div
			class="flex flex-col-reverse gap-2 border-t border-[#e6d9cc] bg-slate-50 p-4 sm:flex-row sm:justify-end"
		>
			<button
				type="button"
				onclick={requestClose}
				class="min-h-11 w-full rounded-lg border border-[#e6d9cc] bg-white px-4 text-sm font-medium text-[#6f4e37] transition-colors hover:bg-[#f4ebe1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 sm:w-auto"
			>
				Batal
			</button>
			<button
				type="button"
				onclick={handleApply}
				disabled={!apiKey || !petaSiap || petaGagalDimuat || !rentangRadius}
				class="min-h-11 w-full rounded-lg bg-orange-500 px-5 text-sm font-semibold text-white transition-colors hover:bg-orange-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
			>
				Gunakan Lokasi Ini
			</button>
		</div>
	</div>
</dialog>
