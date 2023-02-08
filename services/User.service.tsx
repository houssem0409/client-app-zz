
import { API } from "../config/baseApi";
import {  user } from "../utils/mock/IngrediantFakeData";


console.log("api" ,API)
export const getUser = () => {
    return fetch(`${API}`, {
        method: "GET" ,
      
        
    })
    .then(response => {
        return user 
    })
    .catch(err => {
        return user 
    })

}


export const postPhoneNumber = (data : object) => {
    console.log("data ===>" ,data)
    return fetch(`http://192.168.1.86:3001/Client/sendOtpSms`, {
        method: "POST" ,
        headers: {
            Accept: 'application/json', 
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data)
      
        
    })
    .then(response => {
        return response.json() 
    })
    .catch(err => {
        console.log(err)
    })

}

export const verifCode = (data : object) => {
    console.log("data ===>" ,data)
    return fetch(`http://192.168.1.86:3001/Client/validateOtp`, {
        method: "POST" ,
        headers: {
            Accept: 'application/json', 
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data)
      
        
    })
    .then(response => {
        return response.json() 
    })
    .catch(err => {
        console.log(err)
    })

}