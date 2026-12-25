import type { Subpage } from '@/types/navigation';

const WebMVC: Subpage = {
  name: 'Web MVC',
  subpages: [
    {
      name: 'Controllers',
      path: '/frameworks/spring/spring-boot/basics/web-mvc/controllers',
    },
    {
      name: 'Routing & Params',
      path: '/frameworks/spring/spring-boot/basics/web-mvc/routing-params',
    },
    {
      name: 'Validation & Binding',
      path: '/frameworks/spring/spring-boot/basics/web-mvc/validation-binding',
    },
  ],
};

export default WebMVC;
