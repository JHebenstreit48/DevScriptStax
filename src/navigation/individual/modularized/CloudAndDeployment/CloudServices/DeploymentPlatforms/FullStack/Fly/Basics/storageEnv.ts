import type { Subpage } from '@/types/navigation';

const StorageEnv: Subpage = {
  name: 'Storage & Env',
  subpages: [
    {
      name: 'Volumes',
      path: '/fly/basics/storage-env/volumes',
    },
    {
      name: 'Secrets & Env Vars (Fly)',
      path: '/fly/basics/storage-env/secrets-env-vars-fly',
    },
  ],
};

export default StorageEnv;
