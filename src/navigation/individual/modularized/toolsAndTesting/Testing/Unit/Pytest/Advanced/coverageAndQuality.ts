import type { Subpage } from '@/types/navigation';

const CoverageAndQuality: Subpage = {
  name: 'Coverage & Quality',
  subpages: [
    {
      name: 'Coverage (pytest-cov)',
      path: '/pytest/advanced/coverage-and-quality/coverage-pytest-cov',
    },
    {
      name: 'Best Practices',
      path: '/pytest/advanced/coverage-and-quality/best-practices',
    },
  ],
};

export default CoverageAndQuality;
