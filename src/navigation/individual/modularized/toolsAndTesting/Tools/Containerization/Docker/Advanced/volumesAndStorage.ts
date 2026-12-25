import type { Subpage } from '@/types/navigation';

const VolumesAndStorage: Subpage = {
  name: 'Volumes & Storage',
  subpages: [
    {
      name: 'Volumes / Persistence',
      path: '/tools/containerization/docker/volumes',
    },
    {
      name: 'Bind Mounts & Backup',
      path: '/tools/containerization/docker/advanced/storage/mounts-backup',
    },
  ],
};

export default VolumesAndStorage;
