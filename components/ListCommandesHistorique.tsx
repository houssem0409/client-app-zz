import { View } from "react-native";
import CardCommande from "./CardCommande";

const ListCommandesHistorique = ({ data }: any) => {
  return (
    <View testID="container-list-commandes-test-id">
      {data.map((od, index) => (
        <View testID="historique-components-test-id" key={index}>
          <View
            style={{
              width: "90%",
              backgroundColor: "#707070",
              borderRadius: 0.4,
              borderStyle: "solid",
              borderColor: "#707070",
              borderWidth: 0.4,
              alignSelf: "center",
            }}
          ></View>

          <CardCommande onTheWay={false} order={od} />
        </View>
      ))}
    </View>
  );
};

export default ListCommandesHistorique;
