import type { Subpage } from '@/types/navigation';

const RemoteAndAddOns: Subpage = {
  name: 'Remote & Add-ons',
  subpages: [
    {
      name: 'about:debugging (Remote Targets)',
      path: '/firefox-devtools/advanced/remote-and-add-ons/about-debugging-remote-targets',
    },
    {
      name: 'Toolbox Add-ons',
      path: '/firefox-devtools/advanced/remote-and-add-ons/toolbox-add-ons',
    },
  ],
};

export default RemoteAndAddOns;
