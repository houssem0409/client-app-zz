import { toUpper } from "lodash";
import { OrderStatus } from "./interfaces/OrdersStatus";
import Pizza from "./interfaces/Pizza";
import { Ingrediant, Product } from "./mock/PizzaClientDataList";
import getFromSecureStorage from "./secure-storage/getFromSecureStorage";

export function totalPriceInHeader(ProductListState: Product[]) {
  if (ProductListState?.length > 0) {
    let total: number = 0;
    ProductListState.map((prod: any) => {
      let totalPizza: any = prod?.doughPrice;
      if (prod?.toppings) {
        prod?.toppings?.map((ing: any) => {
          totalPizza = totalPizza + ing?.price * ing?.quantity;
        });
        totalPizza = totalPizza * prod?.quantity;
      }
      total = total + totalPizza;
    });

    return `${total.toFixed(3)}`;
  } else {
    return "0.000";
  }
}
export function totalPriceInHeaderNumber(ProductListState: Product[]) {
  if (ProductListState?.length > 0) {
    let total: number = 0;
    ProductListState.map((prod: any) => {
      let totalPizza: any = prod?.doughPrice;
      if (prod?.toppings) {
        prod?.toppings?.map((ing: any) => {
          totalPizza = totalPizza + ing?.price * ing?.quantity;
        });
        totalPizza = totalPizza * prod?.quantity;
      }
      total = total + totalPizza;
    });

    return total;
  } else {
    return 0.0;
  }
}
export function totalPrice(ProductListState: Pizza[], deliveryDistance?: any) {
  let total: number = 0;
  ProductListState.map((prod: Pizza) => {
    let totalPizza: number = prod?.doughPrice;
    if (prod?.toppings) {
      prod?.toppings?.map((ing: any) => {
        totalPizza = totalPizza + ing?.price * ing?.quantity;
      });

      totalPizza = totalPizza * prod?.quantity;
    }
    total = total + totalPizza;
  });

  if (Boolean(deliveryDistance)) {
    return (total + deliveryFeesCalculate(deliveryDistance)).toFixed(3);
  } else {
    return total.toFixed(3);
  }
}
export function totalPriceInBasket(ProductListState: Pizza[],  extraStateList?: any[] , deliveryDistance?: any) {
  let total: number = 0;

  // Calculate total for the main ProductListState
  ProductListState.map((prod: Pizza) => {
    let totalPizza: number = prod?.doughPrice;

    if (prod?.toppings) {
      prod?.toppings?.map((ing: any) => {
        totalPizza = totalPizza + ing?.price * ing?.quantity;
      });

      totalPizza = totalPizza * prod?.quantity;
    }

    total = total + totalPizza;
  });

  // Calculate total for the extraStateList
  if (extraStateList && extraStateList.length > 0) {
    extraStateList.map((extraItem: any) => {
      let extraTotal: number = extraItem?.price * extraItem?.quantity;
      total = total + extraTotal;
    });
  }

  // Add delivery fees if deliveryDistance is provided
  if (Boolean(deliveryDistance)) {
    return (total + deliveryFeesCalculate(deliveryDistance)).toFixed(3);
  } else {
    return total.toFixed(3);
  }
}

export function totalPriceWithFee(
  ProductListState: Pizza[],
  distanceToStore: any
) {
  let total: number = 0;
  let distance = distanceToStore > 7 ? 7 : 3;
  ProductListState.map((prod: Pizza) => {
    let totalPizza: number = prod?.doughPrice;
    if (prod?.toppings) {
      prod?.toppings?.map((ing: any) => {
        totalPizza = totalPizza + ing?.price * ing?.quantity;
      });

      totalPizza = totalPizza * prod?.quantity;
    }
    total = total + totalPizza;
  });

  return total + distance;
}

export function totalPricePickup(ProductListState: Pizza[] ) {
  let total: number = 0;
  ProductListState.map((prod: Pizza) => {
    let totalPizza: number = prod?.doughPrice;
    if (prod?.toppings) {
      prod?.toppings?.map((ing: any) => {
        totalPizza = totalPizza + ing?.price * ing?.quantity;
      });

      totalPizza = totalPizza * prod?.quantity;
    }
    total = total + totalPizza;
  });

  return total.toFixed(3);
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
export function OnepizzaZZPriceCaluculate(prod: any) {
  if (!prod?.toppings) {
    return prod.quantity * prod?.doughPrice;
  }
  let total: any = prod?.doughPrice;
  prod?.toppings.map((ing: any) => {
    total = total + ing?.price * ing?.quantity;
  });

  return total.toFixed(3);
}
export function OnepizzaZZFavPriceCaluculate(prod: any) {
  if (!prod?.toppings) {
    return prod.quantity * prod?.doughPrice;
  }
  let total: number = prod?.doughPrice;
  prod?.toppings.map((ing: any) => {
    total = total + ing?.price * ing?.quantity;
  });

  return total.toFixed(1);
}
export function pizzaComposition(prod: Product): string {
  if (prod?.ingrediant) {
    const textCompo = prod?.ingrediant.reduce((acc, val) => {
      if (val) {
        return acc + val.count + " X " + val.name + " ";
      }
    }, "");
    return textCompo;
  }
  return "No Ingredients";
}

export function pizzaCompositionOrder(prod: Pizza[]) {
  prod.map((p) => {
    if (p?.toppings.length > 0) {
      const textCompo = p?.toppings.reduce((acc, val) => {
        if (val) {
          return acc + val.quantity + " X " + val.toppingName + " ";
        }
      }, "");
      return textCompo;
    }
    return "No Ingredients";
  });
}

export function pizzaCompositionData(prod: any) {
  if (prod?.toppings) {
    const textCompo = prod?.toppings.reduce((acc, val) => {
      if (val) {
        return acc + val.quantity + " X " + val.toppingName + " ";
      }
    }, "");
    return textCompo;
  }
  return "No Ingredients";
}

// export const getExtraImage = (Name: any) => {
//   switch (Name) {
//     case "Eau minérale 1.5L":
//       return require("./../assets/eau.png");
//     case "Coca Cola 0.5L":
//       return require("./../assets/coca.png");
//     case "Frites":
//       return require("./../assets//frites.png");
//     case "Fanta 33CL":
//       return require("./../assets/fanta.png");
//     case "PZZ_Mexican":
//       return require("./../assets/mexicann.png");
//     case "PZZ_Pepperoni":
//       return require("./../assets/pepperoni.png");
//     case "PZZ_4Season":
//       return require("./../assets/four-season.png");
//     case "PZZ_Seafood":
//       return require("./../assets/seafood.png");
//     default:
//       return require("./../assets/frites.png");
//   }
// };
// export const getpizzaImageDetail = (pizzaName: any) => {
//   switch (pizzaName) {
//     case "PZZ_Start":
//       return require("./../assets/pizzaTopping.png");
//     case "PZZ_Tuna":
//       return require("./../assets/pizza-details/tuna.png");
//     case "PZZ_Margherita":
//       return require("./../assets/pizza-details/margarita.png");
//     case "PZZ_Vegetarian":
//       return require("./../assets/pizza-details/veggie.png");
//     case "PZZ_Mexican":
//       return require("./../assets/pizza-details/mexican.png");
//     case "PZZ_Pepperoni":
//       return require("./../assets/pizza-details/pepperoni.png");
//     case "PZZ_4Season":
//       return require("./../assets/pizza-details/4seasons.png");
//     case "PZZ_Seafood":
//       return require("./../assets/pizza-details/seafoodDetail.png");
//     default:
//       return require("./../assets/tuna.png");
//   }
// };

// export const getIngrediantImage = (ingrediantName: any) => {
//   switch (ingrediantName) {
//     case "Basilic":
//       return require("./../assets/basilic.png");
//     case "Carotte":
//       return require("./../assets/Carotte.png");
//     case "Poulpe":
//       return require("./../assets//Poulpe.png");
//     case "Thon":
//       return require("./../assets/thone.png");
//     case "Gruyère":
//       return require("./../assets/gruyéreCup.png");
//     case "Pepperoni":
//       return require("./../assets/peperoni.png");
//     case "Brie de Meaux":
//       return require("./../assets/briedemeaux.png");
//     case "Poivre":
//       return require("./../assets/Poivre.png");
//     case "Champinion":
//       return require("./../assets/Champinion.png");
//     case "Chawarma":
//       return require("./../assets/Chawarma.png");
//     case "escalope":
//       return require("./../assets/scalope.png");
//     case "Cordon Blue":
//       return require("./../assets/Cordon.png");
//     case "escalope panée":
//       return require("./../assets/Panée.png");
//     case "Onion":
//       return require("./../assets/onion.png");
//     case "Bleu d'Auvergne":
//       return require("./../assets/bleudauvergne.png");
//     case "olive":
//       return require("./../assets/olive.png");
//     case "viande hachée":
//       return require("./../assets/viande-hachée.png");
//     case "moule":
//       return require("./../assets/moule.png");
//     case "Shrimp":
//       return require("./../assets/shrimp.png");
//     case "Tomate":
//       return require("./../assets/tomato.png");
//     case "Munster":
//       return require("./../assets/munsterr.png");
//     default:
//       return require("./../assets/Basillic.png");
//   }
// };

export const isAuthenticated = async () => {
  const phone = await getFromSecureStorage("phoneNumber");

  if (phone == null) {
    return false;
  } else {
    return true;
  }
};

export const distance = (lat1: any, lon1: any, lat2: any, lon2: any) => {
  const R = 6371; // Radius of the earth in km
  const dLat = toRadians(lat2 - lat1);
  const dLon = toRadians(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(lat1)) *
      Math.cos(toRadians(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const d = R * c; // Distance in km
  return d;
};

const toRadians = (degrees) => {
  return (degrees * Math.PI) / 180;
};

export const quantityInBasket = (state, extraStateSelector) => {
  let totalQuantity = 0;

  // Calculate quantity from the 'state' array
  if (state.length > 0) {
    for (let i = 0; i < state?.length; i++) {
      totalQuantity += state[i]?.quantity;
    }
  }

  // Calculate quantity from the 'extraState' array
  if (extraStateSelector?.length > 0) {
    for (let i = 0; i < extraStateSelector?.length; i++) {
      totalQuantity += extraStateSelector?.[i]?.quantity;
    }
  }

  return totalQuantity;
};

export const orderStatusMessage = (status) => {
  switch (status) {
    case OrderStatus.NOTASSIGNED:
      return "Commande placée";
    case OrderStatus.ASSIGNED:
      return "Commande acceptée";
    case OrderStatus.CONFIRMED:
      return "En cours de préparation";
    case OrderStatus.READY:
      return "Prete à etre livré";
    case OrderStatus.PICKED:
      return "Prise en charge par le livreur";
    case OrderStatus.DELIVERED:
      return "La commande est livré";
    case OrderStatus.REJECTED:
      return "Commande annuler par le store";
    case OrderStatus.CANCELED:
      return "Commande annuler";
    case OrderStatus.TAKEN:
      return "Prise en charge par le client ";
    case OrderStatus.RETURNED:
      return "Commande retourner par le livreur";
    case OrderStatus.NOTDELIVERED:
      return "Commande retourner au store";
    default:
      return "Status not found";
  }
};

export function safeJsonParse(data: any): string {
  try {
    return JSON.parse(data);
  } catch (error) {
    console.error("Error parsing JSON:", error);
    return ""; // Return an empty string if parsing fails
  }
}

export const verifyNotAssignedStatus = (LastStatus) => {};

export const verifyAssignedStatus = (assigned, LastStatus): boolean => {
  if (
    (assigned != undefined &&
      toUpper(LastStatus.status) == toUpper(OrderStatus.ASSIGNED)) ||
    toUpper(LastStatus.status) == toUpper(OrderStatus.CONFIRMED) ||
    toUpper(LastStatus.status) == toUpper(OrderStatus.READY) ||
    toUpper(LastStatus.status) == toUpper(OrderStatus.PICKED) ||
    toUpper(LastStatus.status) == toUpper(OrderStatus.DELIVERED) ||
    toUpper(LastStatus.status) == toUpper(OrderStatus.TAKEN) ||
    toUpper(LastStatus.status) == toUpper(OrderStatus.REJECTED)
  ) {
    return true;
  } else {
    return false;
  }
};
export const verifyConfirmedStatus = (confirmedStatus, LastStatus) => {
  if (
    (Boolean(confirmedStatus?.status) &&
      LastStatus.status.toUpperCase() == OrderStatus.CONFIRMED.toUpperCase()) ||
    LastStatus.status.toUpperCase() == OrderStatus.READY.toUpperCase() ||
    LastStatus.status.toUpperCase() == OrderStatus.PICKED.toUpperCase() ||
    LastStatus.status.toUpperCase() == OrderStatus.DELIVERED.toUpperCase() ||
    toUpper(LastStatus.status) == toUpper(OrderStatus.TAKEN) ||
    toUpper(LastStatus.status) == toUpper(OrderStatus.REJECTED)
  ) {
    return true;
  } else {
    return false;
  }
};

export const verifyReadyStatus = (readyStatus, LastStatus) => {
  if (
    (Boolean(readyStatus?.status) &&
      toUpper(LastStatus.status) == toUpper(OrderStatus.READY)) ||
    toUpper(LastStatus.status) == toUpper(OrderStatus.PICKED) ||
    toUpper(LastStatus.status) == toUpper(OrderStatus.DELIVERED) ||
    toUpper(LastStatus.status) == toUpper(OrderStatus.TAKEN) ||
    toUpper(LastStatus.status) == toUpper(OrderStatus.REJECTED)
  ) {
    return true;
  } else {
    return false;
  }
};
export const verifyPickedStatus = (pickedUp, LastStatus) => {
  if (
    (Boolean(pickedUp?.status) &&
      toUpper(LastStatus.status) == toUpper(OrderStatus.PICKED)) ||
    toUpper(LastStatus.status) == toUpper(OrderStatus.TAKEN) ||
    toUpper(LastStatus.status) == toUpper(OrderStatus.DELIVERED) ||
    toUpper(LastStatus.status) == toUpper(OrderStatus.REJECTED)
  ) {
    return true;
  } else {
    return false;
  }
};
export const verifyDeliveredStatus = (LastStatus) => {};

interface propsTrack {
  status?: any;
  setLastStatus: (args: object) => void;
  setCancelled: (args: object) => void;
  setAssignedStatus: (args: object) => void;
  setConfirmedStatus: (args: object) => void;
  setPickedUp: (args: object) => void;
  setRedayStatus: (args: object) => void;
  setNotAssignedStatus: (args: object) => void;
  setDelivered: (args: object) => void;
  setRejected: (args: object) => void;
  setTaken: (args: object) => void;
}
export const doSetStatusTrack = (
  status,
  setLastStatus,
  setCancelled,
  setAssignedStatus,
  setConfirmedStatus,
  setPickedUp,
  setRedayStatus,
  setNotAssignedStatus,
  setDelivered,
  setRejected,
  setTaken
) => {
  if (status.length > 0) {
    setLastStatus(status.slice(-1)[0]);
  }
  if (
    status
      .filter((obj) => toUpper(obj.status) === toUpper(OrderStatus.CANCELED))
      .slice(-1)[0] != "undefined"
  ) {
    setCancelled(
      status
        .filter((obj) => toUpper(obj.status) === toUpper(OrderStatus.CANCELED))
        .slice(-1)[0]
    );
  }
  if (
    status
      .filter((obj) => toUpper(obj.status) === toUpper(OrderStatus.NOTASSIGNED))
      .slice(-1)[0] != "undefined"
  ) {
    setNotAssignedStatus(
      status
        .filter(
          (obj) => toUpper(obj.status) === toUpper(OrderStatus.NOTASSIGNED)
        )
        .slice(-1)[0]
    );
  }
  if (
    status
      .filter((obj) => toUpper(obj.status) === toUpper(OrderStatus.ASSIGNED))
      .slice(-1)[0] != "undefined"
  ) {
    setAssignedStatus(
      status
        .filter((obj) => toUpper(obj.status) === toUpper(OrderStatus.ASSIGNED))
        .slice(-1)[0]
    );
  }
  if (
    status
      .filter((obj) => toUpper(obj.status) == toUpper(OrderStatus.CONFIRMED))
      .slice(-1)[0] != "undefined"
  ) {
    setConfirmedStatus(
      status
        .filter((obj) => toUpper(obj.status) === toUpper(OrderStatus.CONFIRMED))
        .slice(-1)[0]
    );
  }
  if (
    status
      .filter((obj) => toUpper(obj.status) == toUpper(OrderStatus.READY))
      .slice(-1)[0] != "undefined"
  ) {
    setRedayStatus(
      status
        .filter((obj) => toUpper(obj.status) == toUpper(OrderStatus.READY))
        .slice(-1)[0]
    );
  }
  if (
    status
      .filter((obj) => toUpper(obj.status) == toUpper(OrderStatus.PICKED))
      .slice(-1)[0] != "undefined"
  ) {
    setPickedUp(
      status
        .filter((obj) => toUpper(obj.status) == toUpper(OrderStatus.PICKED))
        .slice(-1)[0]
    );
  }
  if (
    status
      .filter((obj) => toUpper(obj.status) == toUpper(OrderStatus.DELIVERED))
      .slice(-1)[0] != "undefined"
  ) {
    setDelivered(
      status
        .filter((obj) => toUpper(obj.status) == toUpper(OrderStatus.DELIVERED))
        .slice(-1)[0]
    );
  }
  if (
    status
      .filter((obj) => toUpper(obj.status) == toUpper(OrderStatus.REJECTED))
      .slice(-1)[0] != "undefined"
  ) {
    setRejected(
      status
        .filter((obj) => toUpper(obj.status) == toUpper(OrderStatus.REJECTED))
        .slice(-1)[0]
    );
  }
  if (
    status
      .filter((obj) => toUpper(obj.status) == toUpper(OrderStatus.TAKEN))
      .slice(-1)[0] != "undefined"
  ) {
    setTaken(
      status
        .filter((obj) => toUpper(obj.status) == toUpper(OrderStatus.TAKEN))
        .slice(-1)[0]
    );
  }
};

export const progressPercent = (LastStatus) => {
  switch (LastStatus?.status) {
    case OrderStatus.NOTASSIGNED:
      return 0;
    case OrderStatus.ASSIGNED:
      return 0.2;
    case OrderStatus.CONFIRMED:
      return 0.4;
    case OrderStatus.READY:
      return 0.6;
    case OrderStatus.PICKED:
      return 0.8;
    case OrderStatus.DELIVERED:
      return 1;
    default:
      return null;
  }
};

export const progressPercentPickup = (LastStatus) => {
  switch (LastStatus?.status) {
    case OrderStatus.NOTASSIGNED:
      return 0;
    case OrderStatus.ASSIGNED:
      return;
    case OrderStatus.CONFIRMED:
      return 0.33;
    case OrderStatus.READY:
      return 0.66;
    case OrderStatus.PICKED:
      return;
    case OrderStatus.DELIVERED:
      return 1;
    default:
      return null;
  }
};

export const deliveryFeesCalculate = (distanceToStore: any) => {
  if (distanceToStore < 1) {
    return 1;
  } else if (distanceToStore < 2) {
    return 2;
  } else if (distanceToStore < 3) {
    return 3;
  } else if (distanceToStore < 4) {
    return 4;
  } else if (distanceToStore < 5) {
    return 5;
  } else if (distanceToStore < 6) {
    return 6;
  } else if (distanceToStore < 7) {
    return 7;
  } else if (distanceToStore < 8) {
    return 8;
  } else if (distanceToStore < 9) {
    return 9;
  } else if (distanceToStore < 10) {
    return 10;
  } else {
    return 10;
  }
};

export const showCancelButton = (LastStatus) => {
  if (
    LastStatus?.status.toUpperCase() != OrderStatus.CONFIRMED.toUpperCase() &&
    LastStatus?.status.toUpperCase() != OrderStatus.READY.toUpperCase() &&
    LastStatus?.status.toUpperCase() != OrderStatus.PICKED.toUpperCase() &&
    LastStatus?.status.toUpperCase() != OrderStatus.DELIVERED.toUpperCase() &&
    LastStatus?.status.toUpperCase() != OrderStatus.TAKEN.toUpperCase() &&
    LastStatus?.status.toUpperCase() != OrderStatus.CANCELED.toUpperCase()
  ) {
    return true;
  } else {
    return false;
  }
};


export function getUrisByTopping(animationImages, toppingTarget) {
  const targetTopping = animationImages.find(
    image => image.toppingName === toppingTarget
  );

  if (targetTopping) {
    return targetTopping.uris;
  } else {
    return [];
  }
}

export function checkIfActive(data) {
  for (let i = 0; i < data.length; i++) {
    if (data[i].active === true) {
      return false;
    }
  }
  return true;
}

