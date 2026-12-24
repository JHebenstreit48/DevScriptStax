import type { Subpage } from '@/types/navigation';

const Security: Subpage = {
  name: 'Security',
  subpages: [
    {
      name: 'Token Rotation',
      path: '/mern/advanced/security/token-rotation',
    },
    {
      name: 'Cookies & CSRF',
      path: '/mern/advanced/security/cookies-and-csrf',
    },
  ],
};

export default Security;
