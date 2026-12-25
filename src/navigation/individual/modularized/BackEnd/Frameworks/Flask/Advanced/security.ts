import type { Subpage } from '@/types/navigation';

const Security: Subpage = {
  name: 'Security',
  subpages: [
    {
      name: 'CORS (Flask-CORS)',
      path: '/frameworks/flask/advanced/security/cors',
    },
    {
      name: 'CSRF (WTF-CSRF)',
      path: '/frameworks/flask/advanced/security/csrf',
    },
  ],
};

export default Security;
