import type { Subpage } from '@/types/navigation';

const Fundamentals: Subpage = {
  name: 'Fundamentals',
  subpages: [
    {
      name: 'Introduction',
      path: '/frameworks/spring/spring-main/basics/fundamentals/introduction',
    },
    {
      name: 'IoC Container & Beans',
      path: '/frameworks/spring/spring-main/basics/fundamentals/ioc-beans',
    },
    {
      name: 'Config (JavaConfig/XML)',
      path: '/frameworks/spring/spring-main/basics/fundamentals/config-javaconfig-xml',
    },
    {
      name: 'Component Scan',
      path: '/frameworks/spring/spring-main/basics/fundamentals/component-scan',
    },
  ],
};

export default Fundamentals;
