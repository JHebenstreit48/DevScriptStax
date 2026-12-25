import type { Subpage } from '@/types/navigation';

const SecurityAndOps: Subpage = {
  name: 'Security & Ops',
  subpages: [
    {
      name: 'Users & ACLs',
      path: '/redis/advanced/security-and-ops/users-and-acls',
    },
    {
      name: 'TLS & Auth',
      path: '/redis/advanced/security-and-ops/tls-and-auth',
    },
    {
      name: 'Backup & Restore',
      path: '/redis/advanced/security-and-ops/backup-and-restore',
    },
  ],
};

export default SecurityAndOps;
