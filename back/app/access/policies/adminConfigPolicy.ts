import { ROLES } from '../../shared/constants';

export const adminConfigPolicy = (role: string | undefined) => {
  return role === ROLES.ADMIN || role === ROLES.SUPER;
};
