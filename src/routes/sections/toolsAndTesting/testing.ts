import { RouteObject } from "react-router-dom";

import EndToEnd from '@/routes/individual/topics/toolsAndTesting/Testing/EndToEnd';
import Framework from '@/routes/individual/topics/toolsAndTesting/Testing/Framework';
import Unit from '@/routes/individual/topics/toolsAndTesting/Testing/Unit';

const testing: RouteObject[] = [
  ...EndToEnd,
  ...Framework,
  ...Unit,
];

export default testing;