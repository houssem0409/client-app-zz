import { View } from "react-native";
import Pizza from "../utils/interfaces/Pizza";
import CardCommande from "./CardCommande";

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
  data : order[]
}

const ListCommandesHistorique = ({ data }: props) => {
  return (
    <View testID="container-list-commandes-test-id">
      {data?.length > 0 ? (
        data.map((od : order, index : any) => (
          <View testID="historique-components-test-id" key={index}>
            <CardCommande onTheWay={false} orderr={od} />
          </View>
        ))
      ) : (
        <></>
      )}
    </View>
  );
};

export default ListCommandesHistorique;
