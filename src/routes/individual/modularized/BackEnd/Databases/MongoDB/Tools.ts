import { RouteObject } from "react-router-dom";

import ShellAndServer from '@/routes/individual/modularized/BackEnd/Databases/MongoDB/Tools/ShellAndServer';
import GUIAndCLI from '@/routes/individual/modularized/BackEnd/Databases/MongoDB/Tools/GUIAndCLI';


import DevWorkflow from '@/routes/individual/modularized/BackEnd/Databases/MongoDB/Tools/DevWorkflow';
import DataMoveBackup from '@/routes/individual/modularized/BackEnd/Databases/MongoDB/Tools/dataMoveBackup';
import Monitoring from '@/routes/individual/modularized/BackEnd/Databases/MongoDB/Tools/monitoring';

const Tools: RouteObject[] = [

    ...ShellAndServer,
    ...GUIAndCLI,

    
    ...DevWorkflow,
    ...DataMoveBackup,
    ...Monitoring,
];

export default Tools;