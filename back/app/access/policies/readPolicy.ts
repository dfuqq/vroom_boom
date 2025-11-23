import { ROLES } from '../../shared/constants';

export const readPolicy = (role: string | undefined) => {
	return role === ROLES.ADMIN || role === ROLES.MODERATOR || role === ROLES.READONLY || role === ROLES.SUPER;
};
