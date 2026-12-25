import type { Subpage } from '@/types/navigation';

const Security: Subpage = {
  name: 'Security',
  subpages: [
    {
      name: 'Devise (Auth)',
      path: '/frameworks/ruby-on-rails/advanced/security/devise-auth',
    },
    {
      name: 'Authorization',
      path: '/frameworks/ruby-on-rails/advanced/security/authorization',
    },
  ],
};

export default Security;
