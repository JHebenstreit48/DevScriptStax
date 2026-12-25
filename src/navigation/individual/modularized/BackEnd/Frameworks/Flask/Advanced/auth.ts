import type { Subpage } from '@/types/navigation';

const Auth: Subpage = {
  name: 'Auth',
  subpages: [
    {
      name: 'Flask-Login',
      path: '/frameworks/flask/advanced/auth/flask-login',
    },
    {
      name: 'JWT',
      path: '/frameworks/flask/advanced/auth/jwt',
    },
    {
      name: 'Sessions',
      path: '/frameworks/flask/advanced/auth/sessions',
    },
  ],
};

export default Auth;
