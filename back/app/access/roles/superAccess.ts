import { ROLES } from '../../shared/constants';

export const superAccess = (role: string | undefined) => {
	return role === ROLES.SUPER;
};
