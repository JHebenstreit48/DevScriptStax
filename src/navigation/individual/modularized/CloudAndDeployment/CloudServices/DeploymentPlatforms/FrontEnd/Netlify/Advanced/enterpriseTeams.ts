import type { Subpage } from '@/types/navigation';

const EnterpriseTeams: Subpage = {
  name: 'Enterprise & Teams',
  subpages: [
    {
      name: 'Teams & Roles',
      path: '/netlify/advanced/enterprise-teams/teams-roles',
    },
    {
      name: 'Audit & SSO',
      path: '/netlify/advanced/enterprise-teams/audit-sso',
    },
  ],
};

export default EnterpriseTeams;
