import { ROLES } from '../../shared/constants';

export const cudPolicy = (role: string | undefined) => {
	return role === ROLES.ADMIN || role === ROLES.MODERATOR || role === ROLES.SUPER;
};
