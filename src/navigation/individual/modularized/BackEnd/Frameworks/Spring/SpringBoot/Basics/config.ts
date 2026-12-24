import type { Subpage } from '@/types/navigation';

const Config: Subpage = {
  name: 'Config',
  subpages: [
    {
      name: 'Properties & YAML',
      path: '/frameworks/spring/spring-boot/basics/config/properties-yaml',
    },
    {
      name: 'Profiles',
      path: '/frameworks/spring/spring-boot/basics/config/profiles',
    },
    {
      name: 'External Config & Env',
      path: '/frameworks/spring/spring-boot/basics/config/external-config-env',
    },
  ],
};

export default Config;
