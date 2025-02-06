import { toUpper } from "lodash";
import { OrderStatus } from "./interfaces/OrdersStatus";
import Pizza from "./interfaces/Pizza";
import { Ingrediant, Product } from "./mock/PizzaClientDataList";
import getFromSecureStorage from "./secure-storage/getFromSecureStorage";
import * as Location from "expo-location";
import Geolocation from "react-native-geolocation-service";
import { Alert, Linking, Share } from "react-native";
import axios from "axios";
import deleteFromSecureStorage from "./secure-storage/deleteFromSecureStorage";
import { onSocketDisconnect } from "./socket/socketEvents";
import { useEffect } from "react";
import { useIsFocused } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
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
export function convertToShortNumber(num: number): any {
  if (num >= 1000 && num < 1000000) {
    return (num / 1000).toFixed(1) + "k";
  } else if (num >= 1000000 && num < 1000000000) {
    return (num / 1000000).toFixed(1) + "m";
  } else if (num >= 1000000000 && num < 1000000000000) {
    return (num / 1000000000).toFixed(1) + "b";
  } else {
    return num.toFixed(3);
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
export function totalPriceInBasket(
  ProductListState: Pizza[],
  extraStateList?: any[],
  deliveryDistance?: any
) {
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
export function totalPriceInBasketPickUp(
  ProductListState: Pizza[],
  extraStateList?: any[]
) {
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

  return total.toFixed(3);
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

export function totalPricePickup(ProductListState: Pizza[]) {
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
export function OnepizzaPriceCaluculate(prod: any) {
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
    return prod?.quantity * prod?.doughPrice;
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

export const doSetStatusTrack = (
  status: any,
  setLastStatus: any,
  setCancelled: any,
  setAssignedStatus: any,
  setConfirmedStatus: any,
  setPickedUp: any,
  setRedayStatus: any,
  setNotAssignedStatus: any,
  setDelivered: any,
  setRejected: any,
  setTaken: any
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

export const deliveryFeesCalculate = (distanceToStore: number) => {
  if (distanceToStore <= 3) {
    return 2;
  } else if (distanceToStore <= 5) {
    return 3;
  } else {
    return 4;
  }
};
export const deliveryFeesCalculateCustom = (
  distanceToStore: number,
  feeStructure: Array<{ fees: number; maxRange: number; minRange: number }> = []
): { fees: number; outOfZone: boolean } => {
  // Check if the custom fee structure is valid (array and not empty)
  if (Array.isArray(feeStructure) && feeStructure.length > 0) {
    let outOfZone = true; // Assume out of zone until a match is found

    // Loop through the custom fee structure
    for (const { fees, maxRange, minRange } of feeStructure) {
      if (distanceToStore > minRange && distanceToStore <= maxRange) {
        outOfZone = false; // Inside the zone
        return { fees, outOfZone };
      }
    }

    // If no range matches and distance is beyond the max range, return outOfZone = true
    const maxRange = feeStructure[feeStructure.length - 1].maxRange;
    if (distanceToStore > maxRange) {
      return { fees: 0, outOfZone: true }; // Fees could be 0 or any default value for out-of-zone
    }

    // Otherwise, return the last fee with outOfZone = false

    return {
      fees: feeStructure[feeStructure.length - 1].fees,
      outOfZone: false,
    };
  }

  // Default fee structure logic
  let outOfZone = false; // Default assumption for the default structure
  let fees = 0;

  if (distanceToStore <= 3) {
    fees = 2;
  } else if (distanceToStore <= 5) {
    fees = 3;
  } else {
    fees = 4;
    outOfZone = true; // Assuming distances > 5 are out of zone for the default structure
  }

  return { fees, outOfZone };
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
    (image) => image.toppingName === toppingTarget
  );

  if (targetTopping) {
    return targetTopping.urlsS3;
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

export const requestLocationPermission = async (
  setStatusPermission: any,
  store: any,
  setLoading: any,
  navigation: any,
  passerClick
) => {
  setLoading(true);
  try {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") {
      setLoading(false);
      checkLocationServices();
      return;
    }
    setStatusPermission(status);
    // Fetch location
    const location = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.High,
    });

    // Extract latitude and longitude
    const { latitude, longitude } = location.coords;

    // Fetch address using reverse geocoding
    const geocodedAddress = await Location.reverseGeocodeAsync({
      latitude,
      longitude,
    });
    if (geocodedAddress.length > 0) {
      setLoading(false);

      const formattedAddress = `${geocodedAddress[0].name}, ${geocodedAddress[0].street}, ${geocodedAddress[0].city}, ${geocodedAddress[0].region}, ${geocodedAddress[0].country}`;
      
      try {
        store.dispatch({
          type: "locationSlice/setLocation",
          payload: {
            latitude: latitude,
            longtitude: longitude,
            name: formattedAddress,
          },
        });
        navigation.navigate("RootPizzaCycle", {
          screen: "Home",
        });
      } catch (error) {
        setLoading(false);

        console.log("error redux store", error);
      }
    } else {
      setLoading(false);

      console.log("errror");
    }
  } catch (error) {
    setLoading(false);

    console.error(error);
  } finally {
    passerClick();
  }
};

export const checkLocationServices = () => {
  Geolocation.getCurrentPosition(
    () => {
      console.log("Location services are enabled");
    },
    (error) => {
      if (error.code === 1) {
        Alert.alert(
          "Location Services Disabled",
          "Please enable location services for an optimal experience.",
          [
            {
              text: "Cancel",
              style: "cancel",
            },
            {
              text: "OK",
              onPress: () => {
                Linking.openSettings();
              },
            },
          ]
        );
      } else {
        console.log("Error checking location services:", error);
      }
    }
  );
};

export async function getLocation(setIsBackground: any) {
  setIsBackground(false);
  let { status } = await Location.requestForegroundPermissionsAsync();

  if (status !== "granted") {
    console.log("Permission to access location was denied");
    checkLocationServices();
    return;
  }
  let location = await Location.getCurrentPositionAsync({
    accuracy: Location.Accuracy.High,
  });
  return location;
}

export const getAddressFromApi = async (
  latitude: number,
  longitude: number
): Promise<void> => {
  try {
    const response = await fetch(
      `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=AIzaSyDQdZ3NJ_ScT4WsJG00f1drRUksu062db4`
    );
    const result = await response.json();

    return result;
  } catch (error) {
    console.log("error get address from map ", error);
    throw error;
  }
};

export function getTheNearestStore(stores, addressStore, stateLocation): any {
  let shortestDistance = Infinity;
  let closestLocation = null;

  stores.forEach((location: any) => {
    if (Boolean(addressStore?.name)) {
      const d = distance(
        addressStore?.latitude,
        addressStore?.longtitude,
        location.store?.adresses?.latitude,
        location.store?.adresses?.longtitude
      );
      if (d < shortestDistance) {
        shortestDistance = d;
        closestLocation = location;
      }
    } else if (Boolean(stateLocation?.user?.latitude)) {
      const d = distance(
        stateLocation?.user?.latitude,
        stateLocation?.user?.longtitude,
        location?.store?.adresses?.latitude,
        location?.store?.adresses?.longtitude
      );
      if (d < shortestDistance) {
        shortestDistance = d;
        closestLocation = location;
      }
    } else {
      return;
    }
  });

  return { shortestDistance, closestLocation };
}

export const doGetLocationAndUpdateStore = async (store, setIsBackground) => {
  try {
    const res = await getLocation(setIsBackground);
    if (res) {
      const { latitude, longitude } = res.coords;
      const nameAddress: any = await getAddressFromApi(latitude, longitude);

      const formattedAddress =
        nameAddress?.results?.[0]?.formatted_address?.substring(1, 45);

      store.dispatch({
        type: "locationSlice/setLocation",
        payload: {
          latitude: latitude,
          longtitude: longitude,
          name: formattedAddress,
        },
      });
    }
  } catch (error) {
    console.log("Error in getting location or updating store:", error);
  }
};

export const settings = {
  pizzasLargeAndSmall: false,
};

export const doChooseStore = (
  store: any,
  currentStore: any,
  setInitialRegionMap: any,
  navigation: any,
  setModalHiden: any
) => {
  try {
    store.dispatch({
      type: "storeSlice/setStore",
      payload: { currentStore: currentStore },
    });
    if (Boolean(setInitialRegionMap)) {
      navigation.navigate("Home");
    } else {
      setModalHiden(false);
    }
  } catch (error) {
    console.log("errorrrr ------------------------------------", error);
  }
};

export async function handleSharePress(publicKey: string) {
  try {
    const result = await Share.share({
      message: publicKey ? publicKey : "",
    });
    if (result.action === Share.sharedAction) {
      if (result.activityType) {
        // shared with activity type of result.activityType
      } else {
        // shared
      }
    } else if (result.action === Share.dismissedAction) {
      // dismissed
    }
  } catch (error) {
    alert(error.message);
  }
}

export const getRealDistance = async (
  origin: { lat: number; lng: number },
  destination: { lat: number; lng: number }
): Promise<number | null> => {
  const apiKey = "AIzaSyDQdZ3NJ_ScT4WsJG00f1drRUksu062db4"; // Replace with your API key
  const url = `https://maps.googleapis.com/maps/api/distancematrix/json?origins=${origin.lat},${origin.lng}&destinations=${destination.lat},${destination.lng}&key=${apiKey}`;

  try {
    const response = await axios.get(url);
    const data = response.data;

    if (data.rows[0].elements[0].status === "OK") {
      const distanceInMeters = data.rows[0].elements[0].distance.value;
      return distanceInMeters / 1000; // Convert to km
    } else {
      console.error(
        "Error in Distance Matrix API response:",
        data.rows[0].elements[0].status
      );
      return null;
    }
  } catch (error) {
    console.error("Error fetching real-world distance:", error);
    return null;
  }
};

const GOOGLE_MAPS_API_KEY = "AIzaSyDQdZ3NJ_ScT4WsJG00f1drRUksu062db4"; // Replace with your API key

// Haversine formula
export const distanceFix = (
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number => {
  const R = 6371; // Radius of the earth in km
  const toRadians = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRadians(lat2 - lat1);
  const dLon = toRadians(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(lat1)) *
      Math.cos(toRadians(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c; // Distance in km
};

// Real-world distance calculation using Google Maps Distance Matrix API
const getRealDistanceFix = async (
  origin: { lat: number; lng: number },
  destination: { lat: number; lng: number }
): Promise<number | null> => {
  console.log("origin ====>" , origin , "destination ====>" , destination);
  
  const url = `https://maps.googleapis.com/maps/api/distancematrix/json?origins=${origin.lat},${origin.lng}&destinations=${destination.lat},${destination.lng}&mode=driving&traffic_model=best_guess&departure_time=now&key=${GOOGLE_MAPS_API_KEY}`;

  try {
    const response = await axios.get(url);
    const data = response.data;

    if (data.rows[0].elements[0].status === "OK") {
      return data.rows[0].elements[0].distance.value / 1000; // Convert meters to km
    } else {
      console.error(
        "Distance Matrix API response error:",
        data.rows[0].elements[0].status
      );
      return null;
    }
  } catch (error) {
    console.error("Error fetching real-world distance:", error);
    return null;
  }
};

// Combine both methods to find the nearest store
export async function getTheNearestStoreFix(
  stores: any[],
  addressStore: { latitude: number; longtitude: number; name?: string } | null,
  stateLocation: any
): Promise<any> {
  let shortestDistance = 99999999;
  let closestLocation = null;
  console.log("addressStore ***********" , addressStore , "stateLocation **********" , stateLocation );
  console.log("yyyyyyy" , stores);
  

  for (const location of stores) {
    console.log("location" ,  location);
    
    const storeLat = location.store?.adresses?.latitude;
    const storeLng = location.store?.adresses?.longtitude;
    console.log("storeLat" , "storeLat" , storeLat ,storeLng );
    

    if (!storeLat || !storeLng) continue; // Skip invalid locations

    let originLat: number | null = null;
    let originLng: number | null = null;
    console.log("addressStore?.longtitude ùùùùùùùùùùùùùùùùùùù" , addressStore?.longtitude , stateLocation?.user?.longtitude);
    
    if (addressStore?.name && addressStore?.latitude && addressStore?.longtitude ) {
      originLat = addressStore?.latitude;
      originLng = addressStore?.longtitude;
    } else if (stateLocation?.user?.latitude) {
      originLat = stateLocation?.user?.latitude;
      originLng = stateLocation?.user?.longtitude;
    }

    console.log("originLat" , originLat , "originLng" , originLng);
    
    if (originLat !== null && originLng !== null) {
      // Calculate real-world distance first
      const realDistance = await getRealDistanceFix(
        { lat: originLat, lng: originLng },
        { lat: storeLat, lng: storeLng }
      );
      console.log("real d " , realDistance);
      

      // Use Haversine as a fallback
      const fallbackDistance = distance(
        originLat,
        originLng,
        storeLat,
        storeLng
      );
      console.log("full" , fallbackDistance);
      
      const calculatedDistance = realDistance ?? fallbackDistance;
console.log("calculatedDistance < shortestDistance" , calculatedDistance , shortestDistance);

      if (calculatedDistance < shortestDistance) {
        shortestDistance = calculatedDistance;
        closestLocation = location;
      }
    }
  }

  return { shortestDistance, closestLocation };
}

export const generateCirclePoints = (
  center: any,
  radiusInMeters: number,
  points = 64
) => {
  const earthRadius = 6371000; // Radius of the Earth in meters
  const circlePoints = [];

  for (let i = 0; i < points; i++) {
    const angle = (i * 360) / points;
    const angleRad = (Math.PI / 180) * angle;

    const newLatitude =
      center.latitude +
      (radiusInMeters / earthRadius) * (180 / Math.PI) * Math.sin(angleRad);
    const newLongitude =
      center.longitude +
      ((radiusInMeters / earthRadius) * (180 / Math.PI) * Math.cos(angleRad)) /
        Math.cos(center.latitude * (Math.PI / 180));

    circlePoints.push({ latitude: newLatitude, longitude: newLongitude });
  }

  return circlePoints;
};

export function capitalizeFirstLetter(str) {
  if (!str) return ""; // Handle empty strings
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export const findClosestStore = (currentLocation, stores) => {
  const toRadians = (degrees) => (degrees * Math.PI) / 180;

  const haversineDistance = (loc1, loc2) => {
    const R = 6371; // Earth's radius in kilometers
    const dLat = toRadians(loc2?.adresses?.latitude - loc1.latitude);
    const dLon = toRadians(loc2?.adresses?.longtitude - loc1.longitude);

    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRadians(loc1.latitude)) *
        Math.cos(toRadians(loc2.adresses.latitude)) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c; // Distance in kilometers
  };

  if (!stores || stores.length === 0) {
    return false;
  }

  let closestStore = null;
  let minDistance = Infinity;

  stores.forEach((store) => {
    const distance = haversineDistance(currentLocation, store);
    if (distance < minDistance) {
      minDistance = distance;
      closestStore = { ...store, distance };
    }
  });

  return closestStore;
};

export function getFirstStringAfterSecondUnderscore(name) {
  if (!name || typeof name !== "string") {
    return "Invalid input"; // Handle undefined, null, or non-string input
  }

  const parts = name.split("_"); // Split the string by "_"
  if (parts.length > 2) {
    const result = parts[2]; // Get the first string after the second "_"
    return result === "Start" ? "personaliser" : result + " " + "Personaliser"; // Check if it's "Start"
  }

  return "Not enough parts in the string";
}
export function getFirstStringAfterFirstUnderscore(name) {
  if (!name || typeof name !== "string") {
    return "Invalid input"; // Handle undefined, null, or non-string input
  }

  const parts = name.split("_"); // Split the string by "_"
  if (parts.length > 1) {
    const word = parts[1]; // Get the first string after the first "_"
    return word === "Start" ? "" : word; // Return empty string if it's "Custum"
  }

  return "No underscore found in the string";
}
const clearAppCache = async () => {
  try {
    await AsyncStorage.clear();
    console.log("AsyncStorage cleared!");
  } catch (error) {
    console.error("Error clearing AsyncStorage:", error);
  }
};
export const disconnectClick = async (
  setSellingType,
  store,
  setToggleValue,
  navigation,
  toggleValue
) => {
  setSellingType("delivery");
  await clearAppCache();
  await deleteFromSecureStorage("token");
  await deleteFromSecureStorage("publicKey");
  await deleteFromSecureStorage("privateKey");
  await deleteFromSecureStorage("accountStatus");
  await deleteFromSecureStorage("phoneNumber");
  await deleteFromSecureStorage("country");

  try {
    const selected = {
      name: "",
      isSelected: true,
      latitude: 35.55,
      longtitude: 10.11,
      id: "",
    };
    store.dispatch({
      type: "addressSlice/setAddress",
      payload: {
        selected,
      },
    });
  } catch (error) {
    console.log("error redux store", error);
  }
  try {
    store.dispatch({
      type: "walletSlice/setSolde",
      payload: 0,
    });
  } catch (error) {
    console.log("errorrrr --------------", error);
  }
  try {
    store.dispatch({
      type: "accountStatusSlice/setStatus",
      payload: { status: "" },
    });
  } catch (error) {
    console.log("errorrrr ------------------------------------", error);
  }
  onSocketDisconnect();
  setToggleValue(!toggleValue);

  navigation.navigate("Login");
};



const useFocusedEffect = (callback) => {
  const isFocused = useIsFocused();

  useEffect(() => {
    if (isFocused) {
      const cleanup = callback();
      return () => {
        if (typeof cleanup === "function") {
          cleanup();
        }
      };
    }
  }, [isFocused, callback]);
};

export default useFocusedEffect;
