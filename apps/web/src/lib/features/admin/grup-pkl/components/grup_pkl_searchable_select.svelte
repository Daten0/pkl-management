<script lang="ts">
	import type { OpsiPencarianGrup } from '../types.ts';
	import { filterOpsiPencarian } from '../utils/grup_pkl.ts';

	let {
		id,
		value,
		opsi,
		placeholder,
		disabled = false,
		error = false,
		describedBy,
		pesanKosong = 'Tidak ada hasil yang cocok.',
		onSelect
	}: {
		id: string;
		value: string;
		opsi: readonly OpsiPencarianGrup[];
		placeholder: string;
		disabled?: boolean;
		error?: boolean;
		describedBy?: string;
		pesanKosong?: string;
		onSelect: (id: string) => void;
	} = $props();

	let listboxId = $derived(`${id}-daftar`);

	let inputEl = $state<HTMLInputElement>();
	let query = $state('');
	let open = $state(false);
	let activeIndex = $state(-1);
	let searching = $state(false);
	let syncedValue = '';

	let hasil = $derived(searching ? filterOpsiPencarian(opsi, query) : opsi);

	$effect(() => {
		const currentValue = value;
		const currentOpsi = opsi;

		if (currentValue === syncedValue) return;

		syncedValue = currentValue;
		query = currentValue
			? (currentOpsi.find((item) => item.id === currentValue)?.label ?? '')
			: '';
		open = false;
		activeIndex = -1;
		searching = false;
	});

	function labelTerpilih(): string {
		if (!value) return '';
		return opsi.find((item) => item.id === value)?.label ?? '';
	}

	function bukaDaftar() {
		if (disabled) return;
		open = true;
		activeIndex = -1;
	}

	function tutupDaftar() {
		open = false;
		activeIndex = -1;
		searching = false;
	}

	function pulihkanTampilan() {
		tutupDaftar();
		query = labelTerpilih();
	}

	function pilihOpsi(item: OpsiPencarianGrup) {
		query = item.label;
		open = false;
		activeIndex = -1;
		searching = false;
		onSelect(item.id);
		inputEl?.focus();
	}

	function handleInput(event: Event) {
		query = (event.currentTarget as HTMLInputElement).value;
		open = true;
		searching = true;
		activeIndex = filterOpsiPencarian(opsi, query).length > 0 ? 0 : -1;
	}

	function handleKeydown(event: KeyboardEvent) {
		if (disabled) return;

		if (event.key === 'ArrowDown') {
			event.preventDefault();
			if (!open) {
				open = true;
				activeIndex = hasil.length > 0 ? 0 : -1;
			} else if (hasil.length > 0) {
				activeIndex = activeIndex < 0 ? 0 : (activeIndex + 1) % hasil.length;
			}
			return;
		}

		if (event.key === 'ArrowUp') {
			event.preventDefault();
			if (!open) {
				open = true;
				activeIndex = hasil.length > 0 ? hasil.length - 1 : -1;
			} else if (hasil.length > 0) {
				activeIndex = activeIndex <= 0 ? hasil.length - 1 : activeIndex - 1;
			}
			return;
		}

		if (event.key === 'Enter') {
			const item = open && activeIndex >= 0 ? hasil[activeIndex] : undefined;
			if (item) {
				event.preventDefault();
				pilihOpsi(item);
			}
			return;
		}

		if (event.key === 'Escape') {
			if (open) {
				event.preventDefault();
				event.stopPropagation();
				if (searching) {
					pulihkanTampilan();
				} else {
					tutupDaftar();
				}
			}
			return;
		}

		if (event.key === 'Tab') {
			tutupDaftar();
		}
	}
</script>

<div class="relative min-w-0">
	<input
		bind:this={inputEl}
		{id}
		type="text"
		role="combobox"
		aria-autocomplete="list"
		aria-expanded={open ? 'true' : 'false'}
		aria-controls={listboxId}
		aria-activedescendant={open && activeIndex >= 0 && hasil[activeIndex]
			? `${listboxId}-${hasil[activeIndex].id}`
			: undefined}
		aria-invalid={error ? 'true' : undefined}
		aria-describedby={describedBy}
		autocomplete="off"
		spellcheck="false"
		{placeholder}
		{disabled}
		value={query}
		oninput={handleInput}
		onfocus={bukaDaftar}
		onclick={bukaDaftar}
		onblur={pulihkanTampilan}
		onkeydown={handleKeydown}
		class="h-11 w-full rounded-lg border bg-white px-3 text-base text-[#6f4e37] focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-[#6f4e37]/50 sm:text-sm {error
			? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
			: 'border-[#e6d9cc] focus:border-orange-500 focus:ring-orange-500/30'}"
	/>

	{#if open}
		<ul
			id={listboxId}
			role="listbox"
			aria-label="Daftar pilihan"
			class="mt-1 max-h-56 overflow-y-auto rounded-lg border border-[#e6d9cc] bg-white py-1 shadow-sm"
		>
			{#if hasil.length === 0}
				<li role="presentation" class="px-3 py-3 text-sm text-[#6f4e37]/60">
					{pesanKosong}
				</li>
			{:else}
				{#each hasil as item, index (item.id)}
					{@const aktif = index === activeIndex}
					<li
						id={`${listboxId}-${item.id}`}
						role="option"
						tabindex="-1"
						aria-selected={aktif}
						class="flex min-h-11 cursor-pointer items-center px-3 text-sm transition-colors {aktif
							? 'bg-orange-50 font-medium text-orange-700'
							: 'text-[#6f4e37]'}"
						onmousedown={(event) => event.preventDefault()}
						onmouseenter={() => (activeIndex = index)}
						onclick={() => pilihOpsi(item)}
						onkeydown={(event) => {
							if (event.key === 'Enter' || event.key === ' ') {
								event.preventDefault();
								pilihOpsi(item);
							}
						}}
					>
						{item.label}
					</li>
				{/each}
			{/if}
		</ul>
	{/if}
</div>
