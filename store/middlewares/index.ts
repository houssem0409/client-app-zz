import { testMiddleware } from "./testMiddleware";

const middlewares: Function[] = [testMiddleware];

if (__DEV__) {
  const createDebugger: Function = require("redux-flipper").default;
  middlewares.push(createDebugger);
}

const getMiddlewaresArray =
  (middlewares: Function[]) =>
  (slices = {}) => {
    return middlewares.map((middleware) => {
      return middleware(slices);
    });
  };

export default getMiddlewaresArray(middlewares);
