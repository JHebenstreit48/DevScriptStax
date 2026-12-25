import { RouteObject } from 'react-router-dom';

import CoreConcepts from '@/routes/individual/topics/BackEnd/WebServers/coreConcepts';
import Nginx from '@/routes/individual/topics/BackEnd/WebServers/nginx';
import Apache from '@/routes/individual/topics/BackEnd/WebServers/apache';

const WebServers: RouteObject[] = [
  ...CoreConcepts,
  ...Nginx,
  ...Apache,
];

export default WebServers;
