import { INITIAL_GURU } from '#lib/features/admin/akun-guru/index.ts';

export const entries = () => INITIAL_GURU.map((guru) => ({ uuid_guru: guru.id }));
