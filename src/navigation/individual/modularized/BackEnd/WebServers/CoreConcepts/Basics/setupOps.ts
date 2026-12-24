import type { Subpage } from '@/types/navigation';

const SetupOps: Subpage = {
  name: 'Setup & Ops',
  subpages: [
    {
      name: 'Server OS Choices',
      path: '/core-concepts/basics/setup-ops/server-os-choices',
    },
    {
      name: 'Package Managers & Updates',
      path: '/core-concepts/basics/setup-ops/package-managers-updates',
    },
    {
      name: 'Directory Layout & Doc Roots',
      path: '/core-concepts/basics/setup-ops/directory-layout-doc-roots',
    },
    {
      name: 'Service Management (systemd)',
      path: '/core-concepts/basics/setup-ops/service-management-systemd',
    },
    {
      name: 'Configuration Files & Includes',
      path: '/core-concepts/basics/setup-ops/config-files-and-includes',
    },
  ],
};

export default SetupOps;
