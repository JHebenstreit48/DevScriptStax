import { RouteObject } from "react-router-dom";

import Git from '@/routes/individual/topics/toolsAndTesting/Tools/Containerization/git';
import Docker from '@/routes/individual/topics/toolsAndTesting/Tools/Containerization/docker';

const Containerization: RouteObject[] = [
    ...Git,
    ...Docker,
];

export default Containerization;