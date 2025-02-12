import { Pressable, View, StyleSheet, Modal } from "react-native";
import { themeColors } from "../../utils/Theme/Colors";
import AppText from "../Buttons/AppText";
import Icon from "react-native-vector-icons/Entypo";
import Address from "../../utils/interfaces/Address";
import DeleteIcon from "react-native-vector-icons/MaterialCommunityIcons";
import { WINDOW_HEIGHT } from "@gorhom/bottom-sheet";
import IconPin from "react-native-vector-icons/Entypo";
import { useState } from "react";
import MapView, { Marker } from "react-native-maps";

interface props {
  addr: Address;
  doDeleteAddress: (args: string) => void;
  doUpdateStatusAddress: (args: string) => void;
  selectedAddress: string;
  setSelectedAddress: (args: string) => void;
}

const UnselectedAddressCard = ({
  addr,
  doDeleteAddress,
  doUpdateStatusAddress,
  selectedAddress,
  setSelectedAddress,
}: props) => {
  const [isMapModalVisible, setMapModalVisible] = useState(false);

  const displayAddressInMap = () => {
    setMapModalVisible(true);
  };

  return (
    <>
      <Pressable
        style={styles.container}
        onPress={() => setSelectedAddress(addr?.id)}
      >
        <Pressable style={styles.viewMapBtn} onPress={displayAddressInMap}>
          <IconPin name="eye" size={20} color={"#000"} />
        </Pressable>
        <View
          style={[
            addr.id == selectedAddress ? { width: "70%" } : {},
            styles.addressNameWrapper,
          ]}
        >
          <AppText
            fontSize={14}
            color="#000000"
            fontWeight={400}
            style={{ lineHeight: 24, textAlign: "left" }}
            numberOfLines={1}
          >
            {addr?.name}
          </AppText>
        </View>
        {addr?.id == selectedAddress && (
          <View style={styles.addressBadgeWrapper}>
            <Pressable
              style={styles.deleteBtnWrapper}
              onPress={() => doDeleteAddress(addr.id)}
            >
              <DeleteIcon
                style={{ alignSelf: "center" }}
                name="delete"
                size={24}
              />
            </Pressable>
            <View style={{height : "40%" , width : 2 , backgroundColor : "#D9D9D9"}}></View>
            <Pressable
              style={styles.addressCheckBtnWrapper}
              onPress={() => doUpdateStatusAddress(addr.id)}
            >
              <Icon style={{ alignSelf: "center" }} name="pin" size={20} />
            </Pressable>
          </View>
        )}
      </Pressable>

      {/* Address Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={isMapModalVisible}
        onRequestClose={() => setMapModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <MapView
              style={styles.map}
              initialRegion={{
                latitude: addr?.latitude || 0,
                longitude: addr?.longtitude || 0,
                latitudeDelta: 0.01,
                longitudeDelta: 0.01,
              }}
            >
              <Marker
                coordinate={{
                  latitude: addr?.latitude || 0,
                  longitude: addr?.longtitude || 0,
                }}
                title={addr?.name}
              />
            </MapView>
            <View style={styles.closeWrapper}>
              <View style={styles.addressContent}>
              <IconPin name="location-pin" size={20} color={"#CC4242"} />

              <AppText>{addr?.name}</AppText>
              </View>
              <Pressable
                style={styles.closeButton}
                onPress={() => setMapModalVisible(false)}
              >
                <AppText fontSize={14} color="#AAAAAA" fontWeight={600}>
                  Fermer
                </AppText>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: themeColors.whiteColor,
    borderColor: "#F5F5F5",
    borderWidth: 1,
    height: WINDOW_HEIGHT * 0.075,
    justifyContent: "flex-start",
    alignItems: "flex-start",
    borderRadius: 9,
    marginVertical: 5,
    paddingLeft: 15,
    flexDirection: "row",
    shadowColor: "#0000008C",
    shadowOffset: {
      width: -2,
      height: 4,
    },
    shadowOpacity: 0.28,
    shadowRadius: 6,
    elevation: 6,
  },
  addressContent : {
    display : "flex",
    flexDirection : "row"

  },
  closeWrapper: {
    height: "15%",
    width: "100%",
    position: "absolute",
    zIndex: 2,
    bottom: 0,
    backgroundColor: "#fff",
    alignItems : "center",
    justifyContent : "space-around",
    borderTopLeftRadius : 16,

    borderTopRightRadius : 16
  },
  viewMapBtn: {
    display: "flex",
    position: "absolute",
    height: "100%",
    width: "15%",
    backgroundColor: "#fff",
    right: 0,
    top: 0,
    borderTopLeftRadius: 500,
    borderRadius: 500,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "rgba(0, 0, 0, 0.2)",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 16,
  },
  addressNameWrapper: {
    alignSelf: "center",
    justifyContent: "flex-start",
  },
  addressBadgeWrapper: {
    width: "30%",
    height: "100%",
    flexDirection: "row",
    alignItems : "center"
  },
  deleteBtnWrapper: {
    width: "50%",
    justifyContent: "center",
    alignItems: "center",
    height: "100%",
  },
  addressCheckBtnWrapper: {
    width: "50%",
    justifyContent: "center",
    alignItems: "center",
    height: "100%",
    backgroundColor: "#fff",
  },
  modalContainer: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    width: "100%",
    height: "100%",
    backgroundColor: "#fff",
    overflow: "hidden",
  },
  map: {
    width: "100%",
    height: "95%",
  },
  closeButton: {
    height: "15%",
    alignItems: "center",
    justifyContent: "center",
    color : "#AAAAAA"
  },
});

export default UnselectedAddressCard;
