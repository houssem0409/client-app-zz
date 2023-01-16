
import { API } from "../config";
import { listIngrediants, user } from "../utils/mock/IngrediantFakeData";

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