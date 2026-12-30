export function validasiWajib(label: string, nilai: string): string {
	if (!nilai.trim()) return `${label} wajib diisi.`;
	return '';
}

export function validasiAngka(label: string, nilai: string): string {
	const bersih = nilai.trim();

	if (!bersih) return `${label} wajib diisi.`;
	if (!/^\d+$/.test(bersih)) return `${label} harus berupa angka.`;

	return '';
}
