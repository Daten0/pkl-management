<script lang="ts">
	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import {
		DetailLocationInfo as LocationInfo,
		DetailMember as MemberDetail,
		DetailMentorInfo as MentorInfo,
		DetailOtherInfo as OtherInfo,
		DetailTeacherInfo as TeacherInfo
	} from '#lib/features/student/pengelompokan/index.ts';
	import type {
		GuruPembimbing,
		StatusPengajuan,
		Student
	} from '#lib/features/student/pengelompokan/index.ts';

	const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

	type GrupDetail = {
		locationName: string;
		address: string;
		period: string;
		status: StatusPengajuan;
		guruPembimbing: GuruPembimbing | null;
		mentor: { nama: string; phone: string };
		members: Student[];
		ketuaNisn: string | null;
	};

	let grupId = $derived(page.params.id ?? '');
	let grupIdValid = $derived(UUID_RE.test(grupId));

	let groupData = $state<GrupDetail>({
		locationName: 'PT. Telkom Indonesia Witel Makassar',
		address:
			'Jl. A. P. Pettarani No. 2, Gn. Sari, Kec. Rappocini, Kota Makassar, Sulawesi Selatan',
		period: '15 Agustus 2026 - 15 November 2026',
		status: 'Belum Dikirim',
		guruPembimbing: null,
		mentor: {
			nama: '',
			phone: ''
		},
		members: [
			{
				nisn: '0051234567',
				nama: 'Ahmad Fauzi',
				kelas: 'XI RPL 1',
				program: 'Rekayasa Perangkat Lunak'
			},
			{
				nisn: '0059988776',
				nama: 'Dewi Lestari',
				kelas: 'XI RPL 1',
				program: 'Rekayasa Perangkat Lunak'
			}
		],
		ketuaNisn: null
	});

	function handleSubmitRequest() {
		if (
			confirm('Apakah Anda yakin ingin mengirim pengajuan PKL ini ke Admin untuk diverifikasi?')
		) {
			groupData.status = 'Pending';
			alert('Pengajuan berhasil dikirim!');
		}
	}

	function handleSaveMentor(field: 'nama' | 'phone', value: string) {
		groupData.mentor[field] = value;
	}

	function handleKirimSuara(kandidatNisn: string) {
		if (!groupData.members.some((member) => member.nisn === kandidatNisn)) return;

		groupData.ketuaNisn = kandidatNisn;
	}

	async function handleEditGroup() {
		if (confirm('Apakah anda yakin ingin mengubah Detail Kelompok?')) {
			await goto('/siswa/pengelompokan/create');
		}
	}
</script>

{#if grupIdValid}
	<div
		class="mx-auto flex w-full max-w-7xl flex-col gap-4 rounded-xl border border-[#e6d9cc] bg-white p-4 shadow-sm sm:gap-6 sm:p-6"
	>
		<div
			class="flex flex-col gap-4 border-b border-[#e6d9cc] pb-4 sm:flex-row sm:items-center sm:justify-between"
		>
			<div class="min-w-0">
				<h1 class="text-xl font-bold text-[#6f4e37]">Detail Grup</h1>
				<p class="mt-1 text-sm text-[#6f4e37]/70">
					Review informasi lokasi, pembimbing, dan anggota kelompok PKL Anda.
				</p>
			</div>
			<button
				type="button"
				onclick={handleEditGroup}
				class="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-[#e6d9cc] bg-white px-4 py-2 text-sm font-medium text-[#6f4e37] shadow-sm transition-colors hover:bg-[#f4ebe1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 sm:w-auto"
			>
				<svg class="h-4 w-4 shrink-0 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
					/>
				</svg>
				Edit Kelompok
			</button>
		</div>

		<div class="grid min-w-0 grid-cols-1 items-start gap-4 sm:gap-6 lg:grid-cols-2">
			<div class="flex min-w-0 flex-col gap-4 sm:gap-6">
				<LocationInfo
					locationName={groupData.locationName}
					address={groupData.address}
					period={groupData.period}
				/>
				<TeacherInfo teacher={groupData.guruPembimbing} />
			</div>

			<div class="flex min-w-0 flex-col gap-4 sm:gap-6">
				<MemberDetail
					members={groupData.members}
					ketuaNisn={groupData.ketuaNisn}
					onKirimSuara={handleKirimSuara}
				/>
				<OtherInfo status={groupData.status} />
			</div>
		</div>

		<MentorInfo mentor={groupData.mentor} onSave={handleSaveMentor} />

		<div class="flex justify-end border-t border-[#e6d9cc] pt-4 sm:mt-2">
			<button
				type="button"
				onclick={handleSubmitRequest}
				disabled={groupData.status !== 'Belum Dikirim'}
				class="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-orange-500 px-6 py-2.5 text-sm font-medium text-white shadow-sm transition-all hover:bg-orange-600 focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
			>
				<svg class="h-4 w-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
					/>
				</svg>
				Kirim Pengajuan PKL
			</button>
		</div>
	</div>
{:else}
	<div class="mx-auto w-full max-w-7xl">
		<div
			role="alert"
			class="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 sm:p-6"
		>
			<p class="font-semibold">ID grup tidak valid.</p>
			<p class="mt-1">Alamat halaman harus menggunakan ID grup dengan format UUID.</p>
			<a
				href="/siswa/pengelompokan/create"
				class="mt-4 inline-flex min-h-11 w-full items-center justify-center rounded-lg border border-red-200 bg-white px-4 text-sm font-medium text-red-700 transition-colors hover:bg-red-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 sm:w-auto"
			>
				Kembali ke Pengelompokan
			</a>
		</div>
	</div>
{/if}
