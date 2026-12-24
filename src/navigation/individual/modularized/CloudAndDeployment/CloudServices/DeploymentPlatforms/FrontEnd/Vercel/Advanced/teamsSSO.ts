import type { Subpage } from '@/types/navigation';

const TeamsSSO: Subpage = {
  name: 'Teams & SSO',
  subpages: [
    {
      name: 'Teams & Roles',
      path: '/vercel/advanced/teams-sso/teams-roles',
    },
    {
      name: 'Audit & SSO',
      path: '/vercel/advanced/teams-sso/audit-sso',
    },
  ],
};

export default TeamsSSO;
