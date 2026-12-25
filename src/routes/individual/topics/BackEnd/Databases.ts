import { RouteObject } from "react-router-dom";

import Firebase from '@/routes/individual/topics/BackEnd/Databases/Firebase';
import MongoDB from '@/routes/individual/topics/BackEnd/Databases/MongoDB';
import MySQL from '@/routes/individual/topics/BackEnd/Databases/MySQL';
import PostgreSQL from '@/routes/individual/topics/BackEnd/Databases/PostgreSQL';
import Redis from '@/routes/individual/topics/BackEnd/Databases/redis';
import Sqlite from '@/routes/individual/topics/BackEnd/Databases/sqlite';

const Databases: RouteObject[] = [
    ...Firebase,
    ...MongoDB,
    ...MySQL,
    ...PostgreSQL,
    ...Redis,
    ...Sqlite,
];

export default Databases;