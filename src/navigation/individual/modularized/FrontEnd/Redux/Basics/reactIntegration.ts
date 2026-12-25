import type { Subpage } from '@/types/navigation';

const ReactIntegration: Subpage = {
  name: 'React Integration',
  subpages: [
    {
      name: 'Provider & Store',
      path: '/redux/basics/react-integration/provider-and-store',
    },
    {
      name: 'Hooks (useSelector/useDispatch)',
      path: '/redux/basics/react-integration/hooks',
    },
    {
      name: 'connect (legacy)',
      path: '/redux/basics/react-integration/connect-legacy',
    },
  ],
};

export default ReactIntegration;
