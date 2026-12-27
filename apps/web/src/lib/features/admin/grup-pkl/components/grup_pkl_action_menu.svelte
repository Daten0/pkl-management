<script lang="ts">
	import { tick } from 'svelte';
	import type { GrupPkl } from '../types.ts';

	let {
		grup,
		open,
		onOpen,
		onClose,
		onDetail,
		onPilihGuru,
		onVerifikasi,
		onBatalVerifikasi,
		onDelete
	}: {
		grup: GrupPkl;
		open: boolean;
		onOpen: () => void;
		onClose: () => void;
		onDetail: () => void;
		onPilihGuru: () => void;
		onVerifikasi: () => void;
		onBatalVerifikasi: () => void;
		onDelete: () => void;
	} = $props();

	const menuId = $derived(`grup-pkl-aksi-${grup.id}`);

	let triggerEl = $state<HTMLButtonElement>();
	let menuEl = $state<HTMLDivElement>();
	let position = $state({ top: 0, left: 0 });

	$effect(() => {
		if (!open) return;

		const trigger = triggerEl;
		if (!trigger) return;

		let disposed = false;

		const updatePosition = () => {
			if (!triggerEl) return;

			const rect = triggerEl.getBoundingClientRect();
			const menuWidth = menuEl?.offsetWidth ?? 240;
			const menuHeight = menuEl?.offsetHeight ?? 112;
			const gap = 4;
			const margin = 8;

			let left = rect.right - menuWidth;
			let top = rect.bottom + gap;

			if (top + menuHeight > window.innerHeight - margin) {
				top = rect.top - menuHeight - gap;
			}

			left = Math.min(
				Math.max(left, margin),
				Math.max(margin, window.innerWidth - menuWidth - margin)
			);
			top = Math.min(
				Math.max(top, margin),
				Math.max(margin, window.innerHeight - menuHeight - margin)
			);

			position = { top, left };
		};

		const handlePointerDown = (event: PointerEvent) => {
			const target = event.target;
			if (!(target instanceof Node)) return;
			if (triggerEl?.contains(target) || menuEl?.contains(target)) return;
			onClose();
		};

		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === 'Escape') {
				event.preventDefault();
				event.stopPropagation();
				onClose();
				triggerEl?.focus({ preventScroll: true });
				return;
			}

			if (event.key === 'Tab') {
				onClose();
				return;
			}

			if (
				event.key !== 'ArrowDown' &&
				event.key !== 'ArrowUp' &&
				event.key !== 'Home' &&
				event.key !== 'End'
			) {
				return;
			}

			const items = menuEl
				? Array.from(menuEl.querySelectorAll<HTMLButtonElement>('[role="menuitem"]:not(:disabled)'))
				: [];
			if (items.length === 0) return;

			event.preventDefault();
			const current = items.indexOf(document.activeElement as HTMLButtonElement);
			let next = 0;

			if (event.key === 'Home') {
				next = 0;
			} else if (event.key === 'End') {
				next = items.length - 1;
			} else if (event.key === 'ArrowDown') {
				next = current === -1 ? 0 : (current + 1) % items.length;
			} else {
				next = current === -1 ? items.length - 1 : (current - 1 + items.length) % items.length;
			}

			items[next]?.focus();
		};

		const handleScroll = () => onClose();
		const handleResize = () => onClose();

		updatePosition();
		void tick().then(() => {
			if (disposed || !open) return;
			updatePosition();
			const firstItem = menuEl?.querySelector<HTMLButtonElement>(
				'[role="menuitem"]:not(:disabled)'
			);
			if (firstItem && !menuEl?.contains(document.activeElement)) {
				firstItem.focus({ preventScroll: true });
			}
		});

		document.addEventListener('pointerdown', handlePointerDown, true);
		window.addEventListener('keydown', handleKeyDown);
		window.addEventListener('scroll', handleScroll, true);
		window.addEventListener('resize', handleResize);

		return () => {
			disposed = true;
			document.removeEventListener('pointerdown', handlePointerDown, true);
			window.removeEventListener('keydown', handleKeyDown);
			window.removeEventListener('scroll', handleScroll, true);
			window.removeEventListener('resize', handleResize);
		};
	});

	function toggleMenu() {
		if (open) {
			onClose();
		} else {
			onOpen();
		}
	}

	function handleTriggerKeyDown(event: KeyboardEvent) {
		if (open) return;
		if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
		event.preventDefault();
		event.stopPropagation();
		onOpen();
	}

	function selectDetail() {
		onClose();
		onDetail();
	}

	function selectPilihGuru() {
		onClose();
		onPilihGuru();
	}

	function selectVerifikasi() {
		onClose();
		onVerifikasi();
	}

	function selectBatalVerifikasi() {
		onClose();
		onBatalVerifikasi();
	}

	function selectDelete() {
		onClose();
		onDelete();
	}
</script>

<button
	bind:this={triggerEl}
	type="button"
	onclick={toggleMenu}
	onkeydown={handleTriggerKeyDown}
	aria-haspopup="menu"
	aria-expanded={open}
	aria-controls={open ? menuId : undefined}
	aria-label={`Aksi untuk ${grup.namaLokasiPkl}`}
	class="inline-flex h-11 min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-lg border border-[#e6d9cc] bg-white px-3 text-sm font-medium text-[#6f4e37] transition-colors hover:bg-[#f4ebe1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2"
>
	Aksi
	<svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
		<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
	</svg>
</button>

{#if open}
	<div
		bind:this={menuEl}
		id={menuId}
		role="menu"
		aria-label={`Aksi untuk ${grup.namaLokasiPkl}`}
		style:top={`${position.top}px`}
		style:left={`${position.left}px`}
		class="fixed z-[60] w-60 rounded-lg border border-[#e6d9cc] bg-white p-1 shadow-lg"
	>
		<button
			type="button"
			role="menuitem"
			onclick={selectDetail}
			class="flex min-h-11 w-full items-center gap-2 rounded-md px-3 text-left text-sm font-medium text-[#6f4e37] transition-colors hover:bg-orange-50 hover:text-orange-600 focus-visible:bg-orange-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-orange-500"
		>
			<svg class="h-4 w-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
				<path
					stroke-linecap="round"
					stroke-linejoin="round"
					stroke-width="2"
					d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
				/>
				<path
					stroke-linecap="round"
					stroke-linejoin="round"
					stroke-width="2"
					d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
				/>
			</svg>
			Detail Grup
		</button>

		<button
			type="button"
			role="menuitem"
			onclick={selectPilihGuru}
			class="flex min-h-11 w-full items-center gap-2 rounded-md px-3 text-left text-sm font-medium text-[#6f4e37] transition-colors hover:bg-orange-50 hover:text-orange-600 focus-visible:bg-orange-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-orange-500"
		>
			<svg class="h-4 w-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
				<path
					stroke-linecap="round"
					stroke-linejoin="round"
					stroke-width="2"
					d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
				/>
			</svg>
			{grup.guruPembimbingId ? 'Ubah Guru Pembimbing' : 'Pilih Guru Pembimbing'}
		</button>

		{#if grup.status === 'Belum Diverifikasi'}
			<button
				type="button"
				role="menuitem"
				onclick={selectVerifikasi}
				class="flex min-h-11 w-full items-center gap-2 rounded-md px-3 text-left text-sm font-medium text-[#6f4e37] transition-colors hover:bg-green-50 hover:text-green-700 focus-visible:bg-green-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-green-500"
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
		{:else}
			<button
				type="button"
				role="menuitem"
				onclick={selectBatalVerifikasi}
				class="flex min-h-11 w-full items-center gap-2 rounded-md px-3 text-left text-sm font-medium text-[#6f4e37] transition-colors hover:bg-orange-50 hover:text-orange-600 focus-visible:bg-orange-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-orange-500"
			>
				<svg class="h-4 w-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
					/>
				</svg>
				Batal Verifikasi
			</button>
		{/if}

		<button
			type="button"
			role="menuitem"
			onclick={selectDelete}
			class="flex min-h-11 w-full items-center gap-2 rounded-md px-3 text-left text-sm font-medium text-red-600 transition-colors hover:bg-red-50 focus-visible:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-red-500"
		>
			<svg class="h-4 w-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
				<path
					stroke-linecap="round"
					stroke-linejoin="round"
					stroke-width="2"
					d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
				/>
			</svg>
			Hapus
		</button>
	</div>
{/if}
