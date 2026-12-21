import 'leaflet/dist/leaflet.css';
import './leaflet.css';
import type {
	Circle as LeafletCircle,
	Map as LeafletMap,
	Marker as LeafletMarker,
	TileLayer as LeafletTileLayer
} from 'leaflet';
import {
	PETA_MAKS_ZOOM,
	PETA_MAKASSAR,
	PETA_ZOOM_AWAL
} from '../constants.ts';
import type { MitraKoordinat } from '../types.ts';
import { bulatkanKoordinat } from './koordinat.ts';
import { PETA_ATRIBUSI, buatTileUrlPeta } from './maptiler.ts';
import type {
	PetaCallbacks,
	PetaController,
	PetaLayer,
	PetaMountOptions,
	PetaStatus
} from './types.ts';

type LeafletModule = typeof import('leaflet');

const PETA_MIN_ZOOM = 4;

export function createLeafletMapController(
	apiKey: string,
	callbacks: PetaCallbacks
): PetaController {
	let peta: LeafletMap | undefined;
	let marker: LeafletMarker | undefined;
	let lingkaranLuar: LeafletCircle | undefined;
	let lingkaranDalam: LeafletCircle | undefined;
	let tileLayer: LeafletTileLayer | undefined;
	let leafletLib: LeafletModule | undefined;
	let resizeObserver: ResizeObserver | undefined;

	let mapContainer: HTMLElement | undefined;
	let opsiAwal: PetaMountOptions | undefined;
	let koordinatTerakhir: MitraKoordinat | undefined;
	let pusatTertunda: MitraKoordinat | undefined;
	let zoomTertunda: number | undefined;
	let radiusMin: number | null = null;
	let radiusMax: number | null = null;
	let layerAktif: PetaLayer = 'hybrid';
	let layerTerpasang: PetaLayer | undefined;

	let sesi = 0;
	let jumlahTileBerhasil = 0;
	let statusTerakhir: PetaStatus['state'] | undefined;

	function buatIkonMarker(L: LeafletModule) {
		return L.divIcon({
			className: 'mitra-peta-marker',
			html: '<div style="width:44px;height:52px;display:flex;align-items:flex-start;justify-content:center;filter:drop-shadow(0 2px 3px rgba(0,0,0,.35));"><svg width="44" height="52" viewBox="0 0 44 52" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M22 2C12.6 2 5 9.6 5 19c0 12 17 31 17 31s17-19 17-31C39 9.6 31.4 2 22 2Z" fill="#f97316" stroke="#ffffff" stroke-width="2.5"/><circle cx="22" cy="19" r="6" fill="#ffffff"/></svg></div>',
			iconSize: [44, 52],
			iconAnchor: [22, 50]
		});
	}

	function emitStatus(status: PetaStatus) {
		if (statusTerakhir === status.state) return;

		statusTerakhir = status.state;
		callbacks.onStatusBerubah(status);
	}

	function bersihkanPetaLokal() {
		const petaLama = peta;
		peta = undefined;

		resizeObserver?.disconnect();
		resizeObserver = undefined;

		marker = undefined;
		lingkaranLuar = undefined;
		lingkaranDalam = undefined;
		tileLayer = undefined;
		leafletLib = undefined;
		layerTerpasang = undefined;
		jumlahTileBerhasil = 0;

		petaLama?.remove();
	}

	function perbaruiPosisiLingkaran(latlng: [number, number]) {
		lingkaranLuar?.setLatLng(latlng);
		lingkaranDalam?.setLatLng(latlng);
	}

	function terapkanRadius() {
		if (!lingkaranLuar || !lingkaranDalam) return;

		const min = radiusMin;
		const max = radiusMax;
		if (
			min === null ||
			max === null ||
			!Number.isFinite(min) ||
			!Number.isFinite(max) ||
			min <= 0 ||
			max < min
		) {
			lingkaranLuar.setStyle({ opacity: 0, fillOpacity: 0 });
			lingkaranDalam.setStyle({ opacity: 0, fillOpacity: 0 });
			return;
		}

		lingkaranLuar.setRadius(max);
		lingkaranLuar.setStyle({ opacity: 1, fillOpacity: 0.16 });
		lingkaranDalam.setRadius(min);
		lingkaranDalam.setStyle({ opacity: 1, fillOpacity: 0.08 });
	}

	function pasangLayer(layer: PetaLayer) {
		if (!peta || !leafletLib) return;

		const petaTarget = peta;
		const L = leafletLib;

		if (tileLayer) {
			const layerLama = tileLayer;
			tileLayer = undefined;
			layerTerpasang = undefined;
			petaTarget.removeLayer(layerLama);
		}

		layerTerpasang = undefined;
		jumlahTileBerhasil = 0;
		emitStatus({ state: 'loading' });

		const layerBaru = L.tileLayer(buatTileUrlPeta(layer, apiKey), {
			attribution: PETA_ATRIBUSI,
			maxZoom: PETA_MAKS_ZOOM
		});

		layerBaru.on('tileload', () => {
			if (tileLayer !== layerBaru) return;

			jumlahTileBerhasil += 1;
			emitStatus({ state: 'ready' });
		});

		layerBaru.on('tileerror', () => {
			if (tileLayer !== layerBaru) return;
			if (jumlahTileBerhasil === 0) {
				emitStatus({ state: 'error', reason: 'network' });
			}
		});

		tileLayer = layerBaru;
		layerTerpasang = layer;
		layerBaru.addTo(petaTarget);
	}

	async function pasangPeta() {
		if (!mapContainer) return;

		const sesiMount = ++sesi;
		bersihkanPetaLokal();
		emitStatus({ state: 'loading' });

		try {
			const modul = (await import('leaflet')) as unknown as LeafletModule & {
				default?: LeafletModule;
			};
			const L = modul.default ?? modul;
			if (sesiMount !== sesi || !mapContainer) return;

			leafletLib = L;

			const koordinatPusat = koordinatTerakhir ?? opsiAwal?.koordinat ?? PETA_MAKASSAR;
			const koordinatView = pusatTertunda ?? koordinatPusat;
			const zoom = zoomTertunda ?? opsiAwal?.zoom ?? PETA_ZOOM_AWAL;
			const pusatView: [number, number] = [
				koordinatView.latitude,
				koordinatView.longitude
			];
			const posisiMarker: [number, number] = [
				koordinatPusat.latitude,
				koordinatPusat.longitude
			];

			const petaBaru = L.map(mapContainer, {
				center: pusatView,
				zoom,
				minZoom: PETA_MIN_ZOOM,
				maxZoom: PETA_MAKS_ZOOM,
				zoomControl: true,
				attributionControl: true
			});
			peta = petaBaru;

			marker = L.marker(posisiMarker, {
				draggable: true,
				icon: buatIkonMarker(L),
				title: 'Titik lokasi mitra'
			}).addTo(petaBaru);

			marker.on('drag', () => {
				if (!marker || sesiMount !== sesi) return;

				const posisi = marker.getLatLng();
				const koordinatBaru = bulatkanKoordinat({
					latitude: posisi.lat,
					longitude: posisi.lng
				});
				const latlng: [number, number] = [
					koordinatBaru.latitude,
					koordinatBaru.longitude
				];

				koordinatTerakhir = koordinatBaru;
				perbaruiPosisiLingkaran(latlng);
				callbacks.onKoordinatBerubah(koordinatBaru);
			});

			marker.on('dragend', () => {
				if (!marker || sesiMount !== sesi) return;

				const posisi = marker.getLatLng();
				const koordinatBaru = bulatkanKoordinat({
					latitude: posisi.lat,
					longitude: posisi.lng
				});
				const latlng: [number, number] = [
					koordinatBaru.latitude,
					koordinatBaru.longitude
				];

				koordinatTerakhir = koordinatBaru;
				marker.setLatLng(latlng);
				perbaruiPosisiLingkaran(latlng);
				callbacks.onKoordinatBerubah(koordinatBaru);
			});

			petaBaru.on('click', (event) => {
				if (sesiMount !== sesi) return;

				const koordinatBaru = bulatkanKoordinat({
					latitude: event.latlng.lat,
					longitude: event.latlng.lng
				});
				const latlng: [number, number] = [
					koordinatBaru.latitude,
					koordinatBaru.longitude
				];

				koordinatTerakhir = koordinatBaru;
				marker?.setLatLng(latlng);
				perbaruiPosisiLingkaran(latlng);
				callbacks.onKoordinatBerubah(koordinatBaru);
			});

			lingkaranLuar = L.circle(posisiMarker, {
				radius: 0,
				color: '#f97316',
				weight: 2,
				opacity: 0,
				fillColor: '#f97316',
				fillOpacity: 0
			}).addTo(petaBaru);

			lingkaranDalam = L.circle(posisiMarker, {
				radius: 0,
				color: '#f8fafc',
				weight: 2,
				opacity: 0,
				dashArray: '6 6',
				fillColor: '#f8fafc',
				fillOpacity: 0
			}).addTo(petaBaru);

			terapkanRadius();
			pasangLayer(layerAktif);

			if (typeof ResizeObserver !== 'undefined') {
				resizeObserver = new ResizeObserver(() => petaBaru.invalidateSize());
				resizeObserver.observe(mapContainer);
			}

			requestAnimationFrame(() => {
				if (peta === petaBaru) petaBaru.invalidateSize();
			});
		} catch {
			if (sesiMount !== sesi) return;

			bersihkanPetaLokal();
			emitStatus({ state: 'error', reason: 'unknown' });
		}
	}

	async function mount(container: HTMLElement, opsi: PetaMountOptions) {
		mapContainer = container;
		opsiAwal = { ...opsi, koordinat: { ...opsi.koordinat } };
		koordinatTerakhir = { ...opsi.koordinat };
		pusatTertunda = undefined;
		zoomTertunda = undefined;
		radiusMin = opsi.radiusMin;
		radiusMax = opsi.radiusMax;
		layerAktif = opsi.layer;

		await pasangPeta();
	}

	function destroy() {
		sesi += 1;
		bersihkanPetaLokal();
		mapContainer = undefined;
		opsiAwal = undefined;
		koordinatTerakhir = undefined;
		pusatTertunda = undefined;
		zoomTertunda = undefined;
		radiusMin = null;
		radiusMax = null;
		layerAktif = 'hybrid';
		statusTerakhir = undefined;
	}

	async function retry() {
		if (peta && leafletLib) {
			try {
				pasangLayer(layerAktif);
			} catch {
				bersihkanPetaLokal();
				emitStatus({ state: 'error', reason: 'unknown' });
			}
			return;
		}

		if (!mapContainer) {
			emitStatus({ state: 'error', reason: 'unknown' });
			return;
		}

		await pasangPeta();
	}

	function setMarker(koordinat: MitraKoordinat) {
		koordinatTerakhir = { ...koordinat };
		const latlng: [number, number] = [koordinat.latitude, koordinat.longitude];

		marker?.setLatLng(latlng);
		perbaruiPosisiLingkaran(latlng);
	}

	function setView(koordinat: MitraKoordinat, zoom?: number) {
		if (!peta) {
			pusatTertunda = { ...koordinat };
			if (zoom !== undefined) zoomTertunda = zoom;
			return;
		}

		const latlng: [number, number] = [koordinat.latitude, koordinat.longitude];
		peta.setView(latlng, zoom ?? peta.getZoom(), { animate: false });
	}

	function setRadius(min: number | null, max: number | null) {
		radiusMin = min;
		radiusMax = max;
		terapkanRadius();
	}

	function setLayer(layer: PetaLayer) {
		layerAktif = layer;
		if (!peta || !leafletLib) return;
		if (layer === layerTerpasang && tileLayer) return;

		pasangLayer(layer);
	}

	function getCenter(): MitraKoordinat {
		if (peta) {
			const pusat = peta.getCenter();
			return { latitude: pusat.lat, longitude: pusat.lng };
		}

		return pusatTertunda ?? koordinatTerakhir ?? { ...PETA_MAKASSAR };
	}

	return {
		mount,
		destroy,
		retry,
		setMarker,
		setView,
		setRadius,
		setLayer,
		getCenter
	};
}
