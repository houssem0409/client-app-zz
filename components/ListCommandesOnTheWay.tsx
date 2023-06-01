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
  data : order[],
}

const ListCommandesOnTheWay = ({ data  }: props) => {
  return (
     
    
    <View testID="container-list-commandes-test-id">
      {data.length > 0 ? data.map((od, index) => (
        <View testID="historique-components-test-id" key={index}>
     
          <CardCommandeDetails onTheWay={true} orderr={od} />
        </View>
      )) : (<View>
        <AppText>pas de commande en route </AppText>
      </View>)}
    </View>
    
  );
};

export default ListCommandesOnTheWay;
