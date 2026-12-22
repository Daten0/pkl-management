export type AdminAccountStatus = 'Admin' | 'Super Admin';

export interface AdminProfile {
	username: string;
	status: AdminAccountStatus;
}

export type AdminProfileField = 'username';
