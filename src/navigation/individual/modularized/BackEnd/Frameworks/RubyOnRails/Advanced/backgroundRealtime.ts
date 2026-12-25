import type { Subpage } from '@/types/navigation';

const BackgroundRealtime: Subpage = {
  name: 'Background & Realtime',
  subpages: [
    {
      name: 'Active Job & Sidekiq',
      path: '/frameworks/ruby-on-rails/advanced/background-realtime/active-job-sidekiq',
    },
    {
      name: 'Action Cable',
      path: '/frameworks/ruby-on-rails/advanced/background-realtime/action-cable',
    },
  ],
};

export default BackgroundRealtime;
