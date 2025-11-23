import { ROLES } from '../../shared/constants';

export const blockedAccess = (role: string | undefined) => {
	return role === ROLES.BLOCKED;
};
