import type { Subpage } from '@/types/navigation';

const CISecurity: Subpage = {
  name: 'CI & Security',
  subpages: [
    {
      name: 'CI Integration',
      path: '/tools/package-management/pnpm/advanced/ci-security/ci',
    },
    {
      name: 'Lockfile & Audit',
      path: '/tools/package-management/pnpm/advanced/ci-security/lockfile-audit',
    },
  ],
};

export default CISecurity;
