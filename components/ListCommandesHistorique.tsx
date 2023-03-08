import { View } from "react-native";
import CardCommande from "./CardCommande";

const ListCommandesHistorique = ({ data }: any) => {
  return (
    <View testID="container-list-commandes-test-id">
      {data?.length > 0 ? (
        data.map((od : any, index : any) => (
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
