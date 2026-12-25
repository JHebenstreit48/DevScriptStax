import type { Subpage } from '@/types/navigation';

const DebugWorkflow: Subpage = {
  name: 'Debug Workflow',
  subpages: [
    {
      name: 'Blackboxing & Ignore',
      path: '/chrome-devtools/advanced/debug-workflow/blackboxing-and-ignore',
    },
    {
      name: 'Breakpoints & Watch',
      path: '/chrome-devtools/advanced/debug-workflow/breakpoints-and-watch',
    },
  ],
};

export default DebugWorkflow;
