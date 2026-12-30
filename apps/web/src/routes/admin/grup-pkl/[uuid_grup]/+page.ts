import { INITIAL_GRUP_PKL } from '#lib/features/admin/grup-pkl/index.ts';

export const entries = () => INITIAL_GRUP_PKL.map((grup) => ({ uuid_grup: grup.id }));
