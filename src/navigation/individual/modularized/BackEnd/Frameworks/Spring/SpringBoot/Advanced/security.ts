import type { Subpage } from '@/types/navigation';

const Security: Subpage = {
  name: 'Security',
  subpages: [
    {
      name: 'Spring Security',
      path: '/frameworks/spring/spring-boot/advanced/security/spring-security',
    },
    {
      name: 'JWT (Spring)',
      path: '/frameworks/spring/spring-boot/advanced/security/jwt-spring',
    },
    {
      name: 'OAuth2 / OIDC',
      path: '/frameworks/spring/spring-boot/advanced/security/oauth2-oidc',
    },
  ],
};

export default Security;
