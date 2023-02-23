import Topping from "./Topping"

interface Pizza {
    id : string,
    name : string,
    size : string,
    Price : number,
    quantity ?: number,
    doughPrice : number,
    toppings : Topping[]
}
export default Pizza