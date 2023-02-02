import { Action, Middleware } from "redux";

export const testMiddleware: Middleware =
  (slices) => (store) => (next) => (action: Action) => {
    let result = null;
    result = next(action);
    if (action && action.type === "testStore") {
      try {
        console.log("Test MiddlewareCalled");
      } catch (error) {
        console.error("error in testMiddleware ======>", error);
      }
    }

    return result;
  };
