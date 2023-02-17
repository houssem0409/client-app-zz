import Topping from "./Topping"

interface Pizza {
    id : string,
    name : string,
    size : string,
    Price : number,
    doughPrice : number,
    toppings : Topping[]
}
export default Pizza