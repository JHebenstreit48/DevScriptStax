import type { Subpage } from '@/types/navigation';

const SecurityAdmin: Subpage = {
  name: 'Security & Admin',
  subpages: [
    {
      name: 'Users & Privileges',
      path: '/mysql/advanced/security-admin/users-privileges',
    },
    {
      name: 'SSL/TLS',
      path: '/mysql/advanced/security-admin/ssl-tls',
    },
    {
      name: 'Audit & Logging',
      path: '/mysql/advanced/security-admin/audit-logging',
    },
  ],
};

export default SecurityAdmin;
