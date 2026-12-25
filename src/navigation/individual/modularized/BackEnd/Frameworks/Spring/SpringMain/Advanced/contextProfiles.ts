import type { Subpage } from '@/types/navigation';

const ContextProfiles: Subpage = {
  name: 'Context & Profiles',
  subpages: [
    {
      name: 'ApplicationContext',
      path: '/frameworks/spring/spring-main/advanced/context-profiles/application-context',
    },
    {
      name: 'Profiles & Properties',
      path: '/frameworks/spring/spring-main/advanced/context-profiles/profiles-properties',
    },
  ],
};

export default ContextProfiles;
