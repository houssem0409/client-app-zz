import { Ingrediant, Product } from "./mock/PizzaClientDataList";

export function totalPrice(ProductListState: Product[]) {
  let total: number = 0;
  ProductListState.map((prod: Product) => {
    let totalPizza: number = prod.price;
    if (prod.ingrediant) {
      prod.ingrediant.map((ing: Ingrediant) => {
        totalPizza = totalPizza + ing.price * ing.count;
      });
      total = total + totalPizza * prod.quantity;
    }
  });
  return total;
}

export function OnepizzaPriceCaluculate(prod: Product) {
  if (!prod.ingrediant) {
    return 0;
  }
  let total: number = prod.price;
  prod.ingrediant.map((ing: Ingrediant) => {
    total = total + ing.price * ing.count;
  });
  return total;
}

export function pizzaComposition(prod: Product) {
  if (prod.ingrediant) {
    const textCompo = prod?.ingrediant.reduce((acc, val) => {
      if (val) {
        return acc + val.count + " X " + val.name + " ";
      }
    }, "");
    return textCompo;
  }
  return "No Ingredients";
}

export const getpizzaImage = (pizzaName : any) => {
  
  switch (pizzaName) {
    case "Start":
      return require("./../assets/EmptyPizza.png");
    case "tuna":
      return require("./../assets/tuna.png");
    case "margherita":
      return require("./../assets//margherita.png");
    case "vegetarian":
      return require("./../assets/vegetarian.png");
    case "mexican":
      return require("./../assets/mexican.png");
    case "pepperoni":
      return require("./../assets/pepperoni.png");
    case "four-season":
      return require("./../assets/four-season.png");
    default:
      return require("./../assets/tuna.png");
  }
};

export const getIngrediantImage = (ingrediantName : any) => {
  
  switch (ingrediantName) {
    case "Basilic":
      return require("./../assets/Basillic.png");
    case "Carotte":
      return require("./../assets/Basillic.png");
    case "Poulpe":
      return require("./../assets//Poulpe.png");
    case "Thon":
      return require("./../assets/Thon.png");
    case "Gruyère":
      return require("./../assets/cheese.png");
    case "pepperoni":
      return require("./../assets/pepperoni.png");
    case "Pélardon":
      return require("./../assets/CheeseRapee.png");
    case "Poivre":
      return require("./../assets/Poivre.png");
    case "Champinion":
      return require("./../assets/Champinion.png");
    case "Munster":
      return require("./../assets/cheeseCarre.png");
    default:
      return require("./../assets/Basillic.png");
  }
};




