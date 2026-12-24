import type { Subpage } from '@/types/navigation';

const QualitySecurity: Subpage = {
  name: 'Quality & Security',
  subpages: [
    {
      name: 'Warnings & Errors',
      path: '/eslint/advanced/quality-security/warnings-errors',
    },
    {
      name: 'Security Practices',
      path: '/eslint/advanced/quality-security/security-practices',
    },
  ],
};

export default QualitySecurity;
