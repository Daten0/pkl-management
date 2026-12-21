<script lang="ts">
	import { tick } from 'svelte';
	import type { MitraLokasi } from '../types.ts';

	let {
		mitra,
		open,
		onOpen,
		onClose,
		onEdit,
		onPerpanjang,
		onDelete
	}: {
		mitra: MitraLokasi;
		open: boolean;
		onOpen: () => void;
		onClose: () => void;
		onEdit: () => void;
		onPerpanjang: () => void;
		onDelete: () => void;
	} = $props();

	const menuId = $derived(`mitra-aksi-${mitra.id}`);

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
			const menuWidth = menuEl?.offsetWidth ?? 224;
			const menuHeight = menuEl?.offsetHeight ?? 148;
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
				? Array.from(menuEl.querySelectorAll<HTMLButtonElement>('[role="menuitem"]'))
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
			const firstItem = menuEl?.querySelector<HTMLButtonElement>('[role="menuitem"]');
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
		onOpen();
	}

	function selectEdit() {
		onClose();
		onEdit();
	}

	function selectPerpanjang() {
		onClose();
		onPerpanjang();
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
	aria-label={`Aksi untuk ${mitra.nama}`}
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
		aria-label={`Aksi untuk ${mitra.nama}`}
		style:top={`${position.top}px`}
		style:left={`${position.left}px`}
		class="fixed z-[60] w-56 rounded-lg border border-[#e6d9cc] bg-white p-1 shadow-lg"
	>
		<button
			type="button"
			role="menuitem"
			onclick={selectEdit}
			class="flex min-h-11 w-full items-center gap-2 rounded-md px-3 text-left text-sm font-medium text-[#6f4e37] transition-colors hover:bg-[#f4ebe1] focus-visible:bg-[#f4ebe1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-orange-500"
		>
			<svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
				<path
					stroke-linecap="round"
					stroke-linejoin="round"
					stroke-width="2"
					d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
				/>
			</svg>
			Edit
		</button>

		<button
			type="button"
			role="menuitem"
			onclick={selectPerpanjang}
			class="flex min-h-11 w-full items-center gap-2 rounded-md px-3 text-left text-sm font-medium text-[#6f4e37] transition-colors hover:bg-[#f4ebe1] focus-visible:bg-[#f4ebe1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-orange-500"
		>
			<svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
				<path
					stroke-linecap="round"
					stroke-linejoin="round"
					stroke-width="2"
					d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
				/>
			</svg>
			Perpanjang Kontrak
		</button>

		<div class="my-1 h-px bg-[#e6d9cc]" role="separator"></div>

		<button
			type="button"
			role="menuitem"
			onclick={selectDelete}
			class="flex min-h-11 w-full items-center gap-2 rounded-md px-3 text-left text-sm font-medium text-red-600 transition-colors hover:bg-red-50 focus-visible:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-red-500"
		>
			<svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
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
