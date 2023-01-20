
import { API } from "../config";
import {  user } from "../utils/mock/IngrediantFakeData";

export const getUser = () => {
    return fetch(`${API}`, {
        method: "GET" ,
      
        
    })
    .then(response => {
        return user 
    })
    .catch(err => {
        return user 
        // console.log(err);
    })

}


export const postPhoneNumber = (phonenumber : string) => {
    return fetch(`${API}`, {
        method: "POST" ,
      
        
    })
    .then(response => {
        return phonenumber 
    })
    .catch(err => {
        return phonenumber
        // console.log(err);
    })

}

