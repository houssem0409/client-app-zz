import * as React from "react";

export const navigationRef : any = React.createRef();



export function navigate(name: string, screen?: string, params: object): void {

  if (typeof screen !== 'undefined') {
    navigationRef.current?.navigate(name, params );
  }else{

    navigationRef.current?.navigate(name, params);
  }

}