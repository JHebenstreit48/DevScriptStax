import type { Subpage } from '@/types/navigation';

const AuthBasics: Subpage = {
  name: 'Auth (Basics)',
  subpages: [
    {
      name: 'JWT Flow Overview',
      path: '/mern/basics/auth-basics/jwt-flow-overview',
    },
    {
      name: 'Protected Routes & Guards',
      path: '/mern/basics/auth-basics/protected-routes-and-guards',
    },
  ],
};

export default AuthBasics;
