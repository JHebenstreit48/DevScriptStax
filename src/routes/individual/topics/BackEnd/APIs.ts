import { RouteObject } from "react-router-dom";

import Basics from '@/routes/individual/modularized/BackEnd/APIs/Basics';
import Advanced from '@/routes/individual/modularized/BackEnd/APIs/Advanced';
import REST from '@/routes/individual/modularized/BackEnd/APIs/REST';

const APIs: RouteObject[] = [
    ...Basics,
    ...Advanced,
    ...REST,
];

export default APIs;