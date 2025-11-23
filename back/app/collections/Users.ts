import type { CollectionConfig } from 'payload';
import { adminConfigPolicy } from '../access/policies';
import { blockedAccess } from '../access/roles';

export const Users: CollectionConfig = {
  slug: 'users',
  labels: {
    singular: 'Пользователь',
    plural: 'Пользователи',
  },
  admin: {
    useAsTitle: 'email',
  },
  auth: true,
  access: {
    create: ({ req: { user } }) => adminConfigPolicy(user?.role),
    read: ({ req: { user } }) => adminConfigPolicy(user?.role),
    update: ({ req: { user }, data }) => {
      return data?.role === 'super_admin' && user?.role !== 'super_admin' ? false : adminConfigPolicy(user?.role);
    },
    unlock: ({ req: { user } }) => adminConfigPolicy(user?.role),
    admin: ({ req: { user } }) => !blockedAccess(user?.role),
    delete: ({ req: { user } }) => adminConfigPolicy(user?.role),
  },
  fields: [
    {
      name: 'role',
      label: 'Роль',
      type: 'select',
      hasMany: false,
      options: [
        {
          label: 'Администратор',
          value: 'admin',
        },
        {
          label: 'Модератор',
          value: 'moderator',
        },
        {
          label: 'Только на просмотр',
          value: 'readonly',
        },
        {
          label: 'Заблокирован',
          value: 'blocked',
        },
        {
          label: 'Супер',
          value: 'super_admin',
        },
      ],
      defaultValue: 'super_admin',
      required: true,
      admin: {
        description:
          'Различные роли дают различные права. "Супер" имеет доступ к конфигурациям админ-панели. "Администратор" имеет полный доступ ко всему функционалу. "Модератор" может работать только с контентом. "Только на просмотр" запрещает редактирование и доступ к некоторым коллекциям, которые используются внутри админ-панели. "Заблокирован" запрещает доступ в админ панель в целом.',
      },
    },
  ],
};
