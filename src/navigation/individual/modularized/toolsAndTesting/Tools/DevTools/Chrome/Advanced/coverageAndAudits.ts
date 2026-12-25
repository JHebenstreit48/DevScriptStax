import type { Subpage } from '@/types/navigation';

const CoverageAndAudits: Subpage = {
  name: 'Coverage & Audits',
  subpages: [
    {
      name: 'CSS/JS Coverage',
      path: '/chrome-devtools/advanced/coverage-and-audits/css-js-coverage',
    },
    {
      name: 'Lighthouse Integration',
      path: '/chrome-devtools/advanced/coverage-and-audits/lighthouse-integration',
    },
  ],
};

export default CoverageAndAudits;
