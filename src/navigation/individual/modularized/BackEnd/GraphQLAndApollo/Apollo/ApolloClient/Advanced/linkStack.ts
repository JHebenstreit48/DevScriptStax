import type { Subpage } from '@/types/navigation';

const LinkStack: Subpage = {
  name: 'Link Stack',
  subpages: [
    {
      name: 'HttpLink & Split',
      path: '/apollo/client/advanced/link-stack/http-split',
    },
    {
      name: 'AuthLink & Context',
      path: '/apollo/client/advanced/link-stack/auth-context',
    },
  ],
};

export default LinkStack;
