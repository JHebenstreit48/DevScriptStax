import type { Subpage } from '@/types/navigation';

const Events: Subpage = {
  name: 'Events',
  subpages: [
    {
      name: 'Application Events',
      path: '/frameworks/spring/spring-main/advanced/events/application-events',
    },
    {
      name: 'Listeners',
      path: '/frameworks/spring/spring-main/advanced/events/listeners',
    },
  ],
};

export default Events;
