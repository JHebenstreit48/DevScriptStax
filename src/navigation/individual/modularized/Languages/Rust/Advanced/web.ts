import type { Subpage } from '@/types/navigation';

const Web: Subpage = {
  name: 'Web (Rust)',
  subpages: [
    {
      name: 'HTTP Servers (Axum)',
      path: '/languages/rust/advanced/web/axum-http-servers',
    },
    {
      name: 'HTTP Servers (Actix)',
      path: '/languages/rust/advanced/web/actix-http-servers',
    },
    {
      name: 'Request/Response',
      path: '/languages/rust/advanced/web/request-response',
    },
  ],
};

export default Web;
