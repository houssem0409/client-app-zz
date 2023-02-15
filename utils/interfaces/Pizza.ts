interface Pizza {
    id : string,
    name : string,
    size : string,
    Price : number,
    doughPrice : number,
    toppings : [
        {
            toppingName : string,
            quantity : number
        }
    ]
}
export default Pizza