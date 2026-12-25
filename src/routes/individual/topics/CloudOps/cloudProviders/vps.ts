import { RouteObject } from 'react-router-dom';

import Digitalocean from '@/routes/individual/topics/CloudOps/cloudProviders/vps/digitalocean';
import Linode from '@/routes/individual/topics/CloudOps/cloudProviders/vps/linode';
import HetznerCloud from '@/routes/individual/topics/CloudOps/cloudProviders/vps/hetznerCloud';
import Scaleway from '@/routes/individual/topics/CloudOps/cloudProviders/vps/scaleway';

const Vps: RouteObject[] = [
  ...Digitalocean,
  ...Linode,
  ...HetznerCloud,
  ...Scaleway,
];

export default Vps;
