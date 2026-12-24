import type { Subpage } from '@/types/navigation';

const Fundamentals: Subpage = {
  name: 'Fundamentals',
  subpages: [
    {
      name: 'Common Vulnerabilities',
      path: '/javascript/security/fundamentals/vulnerabilities',
    },
    {
      name: 'XSS and CSRF',
      path: '/javascript/security/fundamentals/xsscsrf',
    },
  ],
};

export default Fundamentals;
