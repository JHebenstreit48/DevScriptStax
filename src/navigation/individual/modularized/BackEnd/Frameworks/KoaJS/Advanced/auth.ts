import type { Subpage } from '@/types/navigation';

const Auth: Subpage = {
  name: 'Auth',
  subpages: [
    {
      name: 'JWT (Koa)',
      path: '/frameworks/koa/advanced/auth/jwt-koa',
    },
    {
      name: 'Sessions',
      path: '/frameworks/koa/advanced/auth/sessions',
    },
    {
      name: 'Passport (Koa)',
      path: '/frameworks/koa/advanced/auth/passport-koa',
    },
  ],
};

export default Auth;
