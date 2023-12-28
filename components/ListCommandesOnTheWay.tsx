import AnimatedLottieView from "lottie-react-native";
import { useMemo } from "react";
import { View } from "react-native";
import Pizza from "../utils/interfaces/Pizza";
import AppText from "./Buttons/AppText";
import CardCommandeDetails from "./CardCommandeDetails";

interface CStore {
  currentStore: {
    id: string;
    phoneNumber: string;
    name: string;
    adresses: {
      name: string;
      latitude: number;
      longtitude: number;
    };
  };
}
interface order {
  id: string;
  orderNumber: string;
  deliveredBy: string;
  Client: {
    FullName: string;
    phoneNumber: string;
    address: {
      name: string;
      latitude: number;
      longtitude: number;
    };
  };
  Store: CStore;
  isPaid: boolean;
  deliveryFees: number;
  totalCost: number;
  Status: string;
  createdAt: string;
  updatedAt: string;
  orderLine: [
    {
      id: string;
      orderNumber: string;
      product: [Pizza];
    }
  ];
  OrderType: string;
  estimatedDeliverytime: number;
}
interface props {
  data: order[];
}

const ListCommandesOnTheWay = ({ data }: props) => {
  const renderedJSX = useMemo(() => {
    return (
      <View testID="container-list-commandes-test-id">
        {data.length > 0 ? (
          data.map((od, index) => (
            <View testID="historique-components-test-id" key={index}>
              <CardCommandeDetails onTheWay={true} orderr={od} />
            </View>
          ))
        ) : (
          <View>
            <View
              style={{
                width: "100%",
                height: "100%",
                justifyContent: "center",
                alignItems: "center",
                paddingVertical: 60,
              }}
            >
              <AnimatedLottieView
                source={require("./../assets/lottie-animations/EmptyListAnimation.json")}
                autoPlay
                loop
                style={{
                  alignSelf: "center",
                  width: "100%",
                  height: "80%",
                  justifyContent: "center",
                }}
              />
              <AppText>pas de commande en route </AppText>
            </View>
          </View>
        )}
      </View>
    );
  }, [data]);
  return renderedJSX;
};

export default ListCommandesOnTheWay;
