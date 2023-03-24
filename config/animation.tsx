import { WINDOW_HEIGHT, WINDOW_WIDTH } from "@gorhom/bottom-sheet";
import { Dimensions } from "react-native";

const { width, height } = Dimensions.get("window");
console.log("====================================");
console.log("width ===>", width);
console.log("height ===>", height);
console.log("====================================");

export const PIZZA_SIZE = width / 2;
export const PIZZA_SIZE_HEIGHT = height;

export const BREAD_PADDING = PIZZA_SIZE * 0.03;
export const INGREDIENT_SCALE = 0.06;
export const MIN_RADIUS = (PIZZA_SIZE / 2) * 0.3;
export const MAX_RADIUS = (PIZZA_SIZE / 2) * 0.6;

export const assets = {
  basil: [
    require("./../assets/basilic/basilic_1.png"),
    require("./../assets/basilic/basilic_1.png"),
    require("./../assets/basilic/basilic_1.png"),
    require("./../assets/basilic/basilic_1.png"),
    require("./../assets/basilic/basilic_1.png"),
    require("./../assets/basilic/basilic_1.png"),
    require("./../assets/basilic/basilic_1.png"),
    require("./../assets/basilic/basilic_1.png"),
    require("./../assets/basilic/basilic_1.png"),
    require("./../assets/basilic/basilic_1.png"),
    require("./../assets/basilic/basilic_1.png"),
    require("./../assets/basilic/basilic_1.png"),
    require("./../assets/basilic/basilic_1.png"),
    require("./../assets/basilic/basilic_1.png"),
    require("./../assets/basilic/basilic_1.png"),
    require("./../assets/basilic/basilic_1.png"),
  ],
  cheese: [
    require("./../assets/cheese/cheese_1.png"),
    require("./../assets/cheese/cheese_1.png"),
    require("./../assets/cheese/cheese_1.png"),
    require("./../assets/cheese/cheese_1.png"),
    require("./../assets/cheese/cheese_1.png"),
    require("./../assets/cheese/cheese_1.png"),
    require("./../assets/cheese/cheese_1.png"),
    require("./../assets/cheese/cheese_1.png"),
    require("./../assets/cheese/cheese_1.png"),
    require("./../assets/cheese/cheese_1.png"),
    require("./../assets/cheese/cheese_1.png"),
    require("./../assets/cheese/cheese_1.png"),
    require("./../assets/cheese/cheese_1.png"),
    require("./../assets/cheese/cheese_1.png"),
    require("./../assets/cheese/cheese_1.png"),
    require("./../assets/cheese/cheese_1.png"),
  ],
  tuna: [
    require("./../assets/tuna/tuna_1.png"),
    require("./../assets/tuna/tuna_2.png"),
    require("./../assets/tuna/tuna_3.png"),
    require("./../assets/tuna/tuna_4.png"),
    require("./../assets/tuna/tuna_5.png"),
    require("./../assets/tuna/tuna_6.png"),
    require("./../assets/tuna/tuna_1.png"),
    require("./../assets/tuna/tuna_2.png"),
    require("./../assets/tuna/tuna_3.png"),
    require("./../assets/tuna/tuna_4.png"),
    require("./../assets/tuna/tuna_5.png"),
    require("./../assets/tuna/tuna_6.png"),
    require("./../assets/tuna/tuna_1.png"),
    require("./../assets/tuna/tuna_2.png"),
    require("./../assets/tuna/tuna_3.png"),
    require("./../assets/tuna/tuna_4.png"),
  ],
  basilic: [
    require("./../assets/basilic/basilic_1.png"),
    require("./../assets/basilic/basilic_2.png"),
    require("./../assets/basilic/basilic_3.png"),
    require("./../assets/basilic/basilic_4.png"),
    require("./../assets/basilic/basilic_5.png"),
    require("./../assets/basilic/basilic_1.png"),
    require("./../assets/basilic/basilic_2.png"),
    require("./../assets/basilic/basilic_3.png"),
    require("./../assets/basilic/basilic_4.png"),
    require("./../assets/basilic/basilic_5.png"),
    require("./../assets/basilic/basilic_5.png"),
    require("./../assets/basilic/basilic_1.png"),
    require("./../assets/basilic/basilic_2.png"),
    require("./../assets/basilic/basilic_3.png"),
    require("./../assets/basilic/basilic_4.png"),
    require("./../assets/basilic/basilic_5.png"),
  ],
  pepperoni: [
    require("./../assets/pepperoni/pepperoni_1.png"),
    require("./../assets/pepperoni/pepperoni_2.png"),
    require("./../assets/pepperoni/pepperoni_3.png"),
    require("./../assets/pepperoni/pepperoni_4.png"),
    require("./../assets/pepperoni/pepperoni_5.png"),
    require("./../assets/pepperoni/pepperoni_1.png"),
    require("./../assets/pepperoni/pepperoni_2.png"),
    require("./../assets/pepperoni/pepperoni_3.png"),
    require("./../assets/pepperoni/pepperoni_4.png"),
    require("./../assets/pepperoni/pepperoni_5.png"),
    require("./../assets/pepperoni/pepperoni_1.png"),
    require("./../assets/pepperoni/pepperoni_2.png"),
    require("./../assets/pepperoni/pepperoni_3.png"),
    require("./../assets/pepperoni/pepperoni_4.png"),
    require("./../assets/pepperoni/pepperoni_5.png"),
  ],
  pepper: [
    require("./../assets/pepper/pepper_1.png"),
    require("./../assets/pepper/pepper_2.png"),
    require("./../assets/pepper/pepper_3.png"),
    require("./../assets/pepper/pepper_4.png"),
    require("./../assets/pepper/pepper_5.png"),
    require("./../assets/pepper/pepper_1.png"),
    require("./../assets/pepper/pepper_2.png"),
    require("./../assets/pepper/pepper_3.png"),
    require("./../assets/pepper/pepper_4.png"),
    require("./../assets/pepper/pepper_5.png"),
    require("./../assets/pepper/pepper_1.png"),
    require("./../assets/pepper/pepper_2.png"),
    require("./../assets/pepper/pepper_3.png"),
    require("./../assets/pepper/pepper_4.png"),
    require("./../assets/pepper/pepper_5.png"),
  ],
};
