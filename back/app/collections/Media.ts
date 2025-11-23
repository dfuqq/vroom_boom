import type { CollectionConfig } from 'payload';
import { cudPolicy } from '../access/policies';

export const Media: CollectionConfig = {
  slug: 'media',
  access: {
    read: () => true,
    create: ({ req: { user } }) => cudPolicy(user?.role),
    update: ({ req: { user } }) => cudPolicy(user?.role),
    delete: ({ req: { user } }) => cudPolicy(user?.role),
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
    },
  ],
  upload: true,
};
