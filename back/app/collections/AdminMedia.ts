import type { CollectionConfig, RowField, TextField } from 'payload';
import { superAccess } from '../access/roles';

export const AdminMedia: CollectionConfig = {
  slug: 'admin_media',
  labels: {
    singular: 'Файл Админ-Панели',
    plural: 'Файлы Админ-Панели',
  },
  access: {
    read: ({ req: { user } }) => superAccess(user?.role),
    create: ({ req: { user } }) => superAccess(user?.role),
    update: () => false,
    delete: ({ req: { user } }) => superAccess(user?.role),
  },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'alt',
          type: 'text',
          required: true,
        } satisfies TextField,
      ],
    } satisfies RowField,
  ],
  upload: { mimeTypes: ['image/jpeg'] },
  admin: {
    description: 'ВНИМАНИЕ! Грузить ТОЛЬКО jpeg. Обновление невозможно, только удалять',
  },
};
