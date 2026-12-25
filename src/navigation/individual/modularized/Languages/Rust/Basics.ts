import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/Languages/Rust/Basics/fundamentals';
import MemoryErrors from '@/navigation/individual/modularized/Languages/Rust/Basics/memoryErrors';
import ProjectSetup from '@/navigation/individual/modularized/Languages/Rust/Basics/projectSetup';
import IoData from '@/navigation/individual/modularized/Languages/Rust/Basics/ioData';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    MemoryErrors,
    ProjectSetup,
    IoData,
  ],
};

export default Basics;
