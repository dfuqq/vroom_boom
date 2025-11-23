import { ROLES } from '../../shared/constants';

export const readonlyAccess = (role: string | undefined) => {
	return role === ROLES.READONLY;
};
