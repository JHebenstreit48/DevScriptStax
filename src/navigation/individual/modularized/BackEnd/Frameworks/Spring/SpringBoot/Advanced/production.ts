import type { Subpage } from '@/types/navigation';

const Production: Subpage = {
  name: 'Production',
  subpages: [
    {
      name: 'Packaging (Jar/War)',
      path: '/frameworks/spring/spring-boot/advanced/production/packaging-jar-war',
    },
    {
      name: 'Graceful Shutdown',
      path: '/frameworks/spring/spring-boot/advanced/production/graceful-shutdown',
    },
  ],
};

export default Production;
