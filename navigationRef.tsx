import * as React from "react";

export const navigationRef : any = React.createRef();

export function navigate(name , screenName ,  params) {
  navigationRef.current?.navigate(name, {screen : screenName}, params);
}
