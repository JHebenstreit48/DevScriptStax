import type { Subpage } from '@/types/navigation';

const Methods: Subpage = {
  name: 'Modern Methods',
  subpages: [
    {
      name: 'Social Logins',
      path: '/authentication/intermediate/methods/social-logins',
    },
    {
      name: 'WebAuthn',
      path: '/authentication/intermediate/methods/webauthn',
    },
  ],
};

export default Methods;
