import type { Subpage } from '@/types/navigation';

const Requests: Subpage = {
  name: 'Requests',
  subpages: [
    {
      name: 'Build Requests',
      path: '/tools/api/insomnia/basics/requests/build',
    },
    {
      name: 'Params & Headers',
      path: '/tools/api/insomnia/basics/requests/params-headers',
    },
    {
      name: 'Bodies & Files',
      path: '/tools/api/insomnia/basics/requests/bodies-files',
    },
  ],
};

export default Requests;
