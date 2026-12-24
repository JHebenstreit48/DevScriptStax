import type { Subpage } from '@/types/navigation';

const PackageMgmt: Subpage = {
  name: 'Package Mgmt',
  subpages: [
    {
      name: 'pubspec.yaml',
      path: '/dart/tools/pkg/pubspec',
    },
    {
      name: 'pub get/upgrade',
      path: '/dart/tools/pkg/pub-get-upgrade',
    },
  ],
};

export default PackageMgmt;
