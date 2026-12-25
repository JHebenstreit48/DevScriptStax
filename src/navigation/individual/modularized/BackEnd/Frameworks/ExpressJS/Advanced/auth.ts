import type { Subpage } from '@/types/navigation';

const Auth: Subpage = {
  name: 'Auth',
  subpages: [
    {
      name: 'Passport.js',
      path: '/frameworks/express/advanced/auth/passport',
    },
    {
      name: 'JWT',
      path: '/frameworks/express/advanced/auth/jwt',
    },
    {
      name: 'Sessions',
      path: '/frameworks/express/advanced/auth/sessions',
    },
  ],
};

export default Auth;
