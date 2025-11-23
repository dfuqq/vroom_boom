import { ROLES } from '../../shared/constants';

export const moderatorAccess = (role: string | undefined) => {
	return role === ROLES.MODERATOR;
};
