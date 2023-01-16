
import { API } from "../config";
import { listIngrediants } from "../utils/mock/IngrediantFakeData";

export const getIngrediants = () => {
    return fetch(`${API}`, {
        method: "GET" ,
      
        
    })
    .then(response => {
        return listIngrediants 
    })
    .catch(err => {
        return listIngrediants 
        // console.log(err);
    })

}