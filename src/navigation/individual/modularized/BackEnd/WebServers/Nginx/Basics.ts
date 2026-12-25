import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/BackEnd/WebServers/Nginx/Basics/fundamentals';
import Configuration from '@/navigation/individual/modularized/BackEnd/WebServers/Nginx/Basics/configuration';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    Configuration,
  ],
};

export default Basics;
