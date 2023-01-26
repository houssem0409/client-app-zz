import { Ingrediant, Product } from "./mock/PizzaClientDataList";

    
  export function totalPrice(ProductListState: Product[]) {
    let total: number = 0;
    ProductListState.map((prod: Product) => {
      let totalPizza: number = prod.price;
      prod.ingrediant.map((ing: Ingrediant) => {
        totalPizza = totalPizza + ing.price * ing.count;
      });
      total = total + totalPizza * prod.quantity;
    });
    return total;
  }


  export function OnepizzaPriceCaluculate(prod: Product) {
    let total: number = prod.price;
    prod.ingrediant.map((ing: Ingrediant) => {
      total = total + ing.price * ing.count;
    });
    return total;
  }

  export function pizzaComposition(prod: Product) {
    const textCompo = prod.ingrediant.reduce((acc, val) => {
      if (val) {
        return acc + val.count + " X " + val.name + " ";
      }
      return acc;
    }, "");
    return textCompo;
  }