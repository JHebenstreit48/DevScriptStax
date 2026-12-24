import type { Subpage } from '@/types/navigation';

const InsoCI: Subpage = {
  name: 'Inso & CI',
  subpages: [
    {
      name: 'Inso CLI',
      path: '/tools/api/insomnia/advanced/inso-ci/inso-cli',
    },
    {
      name: 'CI Pipelines',
      path: '/tools/api/insomnia/advanced/inso-ci/pipelines',
    },
  ],
};

export default InsoCI;
