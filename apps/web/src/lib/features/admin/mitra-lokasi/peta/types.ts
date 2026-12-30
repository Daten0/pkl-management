import type { PetaProviderId } from '#lib/config/public_env.ts';
import type { MitraKoordinat } from '../types.ts';

export type PetaLayer = 'hybrid' | 'satellite';

export const DAFTAR_LAYER: PetaLayer[] = ['hybrid', 'satellite'];

export const PETA_LAYER_LABELS: Record<PetaLayer, string> = {
	hybrid: 'Hybrid',
	satellite: 'Satelit'
};

export type HasilPencarianAlamat = {
	id: string;
	label: string;
	latitude: number;
	longitude: number;
};

export type CariAlamatOptions = {
	signal?: AbortSignal;
	proximity?: MitraKoordinat;
};

export type PetaStatus =
	| { state: 'loading' }
	| { state: 'ready' }
	| { state: 'error'; reason: 'auth' | 'network' | 'unknown'; message?: string };

export type PetaCallbacks = {
	onKoordinatBerubah: (koordinat: MitraKoordinat) => void;
	onStatusBerubah: (status: PetaStatus) => void;
};

export type PetaMountOptions = {
	koordinat: MitraKoordinat;
	layer: PetaLayer;
	radiusMin: number | null;
	radiusMax: number | null;
	zoom: number;
};

export interface PetaController {
	mount(container: HTMLElement, opsi: PetaMountOptions): Promise<void>;
	destroy(): void;
	retry(): Promise<void>;
	setMarker(koordinat: MitraKoordinat): void;
	setView(koordinat: MitraKoordinat, zoom?: number): void;
	setRadius(min: number | null, max: number | null): void;
	setLayer(layer: PetaLayer): void;
	getCenter(): MitraKoordinat;
}

export interface PetaProvider {
	readonly id: PetaProviderId;
	createMap(callbacks: PetaCallbacks): PetaController;
	cariAlamat(query: string, opsi?: CariAlamatOptions): Promise<HasilPencarianAlamat[]>;
}
