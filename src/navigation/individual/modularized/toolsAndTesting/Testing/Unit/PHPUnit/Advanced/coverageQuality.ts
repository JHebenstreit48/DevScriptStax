import type { Subpage } from '@/types/navigation';

const CoverageQuality: Subpage = {
  name: 'Coverage & Quality',
  subpages: [
    {
      name: 'Code Coverage',
      path: '/testing/unit/phpunit/advanced/coverage-quality/code-coverage',
    },
    {
      name: 'Risky & Incomplete',
      path: '/testing/unit/phpunit/advanced/coverage-quality/risky-incomplete',
    },
  ],
};

export default CoverageQuality;
