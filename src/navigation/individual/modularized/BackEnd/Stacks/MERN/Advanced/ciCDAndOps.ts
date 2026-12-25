import type { Subpage } from '@/types/navigation';

const CICDAndOps: Subpage = {
  name: 'CI/CD & Ops',
  subpages: [
    {
      name: 'Build/Test/Deploy',
      path: '/mern/advanced/ci-cd-and-ops/build-test-deploy',
    },
    {
      name: 'Logs & Monitoring',
      path: '/mern/advanced/ci-cd-and-ops/logs-and-monitoring',
    },
  ],
};

export default CICDAndOps;
