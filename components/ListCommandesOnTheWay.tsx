import { View } from "react-native";
import CardCommande from "./CardCommande";

const ListCommandesOnTheWay = ({ data }: any) => {
  return (
    <View testID="container-list-commandes-test-id">
      {data.length > 0 ? data.map((od, index) => (
        <View testID="historique-components-test-id" key={index}>
     
          <CardCommande onTheWay={true} orderr={od} />
        </View>
      )) : (<></>)}
    </View>
  );
};

export default ListCommandesOnTheWay;
