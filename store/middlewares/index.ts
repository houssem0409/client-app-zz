import { testMiddleware } from "./testMiddleware";

const middlewares: Function[] = [testMiddleware];

const getMiddlewaresArray =
  (middlewares: Function[]) =>
  (slices = {}) => {
    return middlewares.map((middleware) => {
      return middleware(slices);
    });
  };

export default getMiddlewaresArray(middlewares);
