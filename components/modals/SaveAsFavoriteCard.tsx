import { Modal, Pressable, Text, TextInput, View } from "react-native";
import { themeColors } from "../../utils/Theme/Colors";

import Icon from "react-native-vector-icons/Entypo";
import IconAnt from "react-native-vector-icons/AntDesign";

const SaveAsFavoriteCard = ({
  setModalSaveHidden,
  modalsavehidden,
  sellingType,
}) => {
  return (
    <View
      testID="container-save-as-test-id"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
    >
      <View
        style={{
          height: "70%",
          width: "90%",
          justifyContent: "center",
          alignItems: "center",
          marginTop: "50%",
          alignSelf: "center",
          marginBottom: "20%",
        }}
      >
        <View
          style={{
            height: 248,
            width: 339,
            backgroundColor: "#FFFFFF",
            marginBottom: "70%",
            borderRadius: 6,
            justifyContent: "space-evenly",
          }}
        >
          <Pressable
            testID="btn-close-modal-test-id"
            hitSlop={20}
            style={{
              alignSelf: "flex-end",
              height: 15,
              width: 15,
              marginRight: 5,
              justifyContent: "flex-start",
            }}
            onPress={() => setModalSaveHidden(false)}
          >
            <IconAnt name="close" size={18} />
          </Pressable>

          <Text
            style={{
              alignSelf: "center",
              fontSize: 16,
              fontWeight: "400",
            }}
          >
            SauveGarder
          </Text>
          <TextInput
            placeholder=""
            style={{
              height: 48,
              width: 294,
              borderRadius: 6,
              borderWidth: 2,
              borderStyle: "solid",
              borderColor: "#707070",
              alignSelf: "center",
            }}
          />
          <Pressable
            style={[
              sellingType == "delivery"
                ? { backgroundColor: themeColors.primaryColor }
                : { backgroundColor: themeColors.primaryViolet },
              {
                width: 295,
                height: 48,
                borderRadius: 6,
                alignSelf: "center",
                justifyContent: "center",
              },
            ]}
          >
            <Text
              style={{
                alignSelf: "center",
                fontSize: 20,
                fontWeight: "700",
                lineHeight: 24,
              }}
            >
              Confirmer
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
};

export default SaveAsFavoriteCard;
