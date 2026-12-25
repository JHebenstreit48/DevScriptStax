import { RouteObject } from "react-router-dom";

import Fundamentals from '@/routes/individual/modularized/FrontEnd/CSS/Tools/Preprocessors/Less/Fundamentals';
import AdvancedConcepts from '@/routes/individual/modularized/FrontEnd/CSS/Tools/Preprocessors/Less/AdvancedConcepts';
import BestPractices from '@/routes/individual/modularized/FrontEnd/CSS/Tools/Preprocessors/Less/BestPractices';
import Advanced from '@/routes/individual/modularized/FrontEnd/CSS/Tools/Preprocessors/Less/advanced';

const Less: RouteObject[] = [
  ...Fundamentals,
  ...AdvancedConcepts,
  ...BestPractices,
  ...Advanced,
];

export default Less;
