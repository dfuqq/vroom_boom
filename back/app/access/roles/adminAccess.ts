import { ROLES } from '../../shared/constants';

export const adminAccess = (role: string | undefined) => {
	return role === ROLES.ADMIN;
};
