import { RouteObject } from 'react-router-dom';

import Fundamentals from '@/routes/individual/modularized/BackEnd/APIs/REST/Fundamentals';
import HTTPMethods from '@/routes/individual/modularized/BackEnd/APIs/REST/HTTPMethods';
import EndpointsAndResources from '@/routes/individual/modularized/BackEnd/APIs/REST/EndpointsAndResources';
import RESTfulDesignPrinciples from '@/routes/individual/modularized/BackEnd/APIs/REST/RESTfulDesignPrinciples';
import ErrorHandling from '@/routes/individual/modularized/BackEnd/APIs/REST/ErrorHandling';

const REST: RouteObject[] = [
  ...Fundamentals,
  ...HTTPMethods,
  ...EndpointsAndResources,
  ...RESTfulDesignPrinciples,
  ...ErrorHandling,
];

export default REST;
