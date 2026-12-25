import type { Subpage } from '@/types/navigation';

const CISecurity: Subpage = {
  name: 'CI & Security',
  subpages: [
    {
      name: 'CI Integration',
      path: '/tools/package-management/yarn/advanced/ci-security/ci',
    },
    {
      name: 'Resolutions & Audits',
      path: '/tools/package-management/yarn/advanced/ci-security/resolutions-audit',
    },
  ],
};

export default CISecurity;
