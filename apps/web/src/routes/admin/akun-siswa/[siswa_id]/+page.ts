import { INITIAL_SISWA } from '#lib/features/admin/akun-siswa/index.ts';

export const entries = () => INITIAL_SISWA.map((siswa) => ({ siswa_id: siswa.id }));
