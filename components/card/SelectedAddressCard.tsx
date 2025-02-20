import React, { useState } from "react";
import { WINDOW_HEIGHT } from "@gorhom/bottom-sheet";
import { Pressable, View, StyleSheet, Modal } from "react-native";
import { themeColors } from "../../utils/Theme/Colors";
import AppText from "../Buttons/AppText";
import Address from "../../utils/interfaces/Address";
import DeleteIcon from "react-native-vector-icons/MaterialCommunityIcons";
import { useSelector, useStore } from "react-redux";
import { Store } from "redux";
import Icon from "react-native-vector-icons/Entypo";
import IconPin from "react-native-vector-icons/Entypo";
import MapView, { Marker } from "react-native-maps";

interface CAddress {
  addr: Address;
  selectedAddressSelected: boolean;
  setSelectAddressSelected: (args: boolean) => void;
  data: Address[];
  doDeleteSelectedAddress;
  doUpdateStatusAddress: any;
  setLoading : any
}

const SelectedAddressCard = ({
  addr,
  selectedAddressSelected,
  setSelectAddressSelected,
  data,
  doDeleteSelectedAddress,
  doUpdateStatusAddress,
  setLoading
}: CAddress) => {
  const store = useStore() as Store;
  const [isMapModalVisible, setMapModalVisible] = useState(false);

  const ActuelAddress = useSelector(
    (state: Storage) => state?.entities?.addressSlice?.address
  );

  const onPressAction = () => {
    if (data.length > 1) {
      try {
        store.dispatch({
          type: "addressSlice/setAddress",
          payload: {
            selected: addr,
          },
        });
        setSelectAddressSelected(false);
      } catch (error) {
        console.log("error redux store", error);
      }

      return;
    } else {
      setSelectAddressSelected(!selectedAddressSelected);
    }
  };

  const fromStoreAddress = useSelector(
    (state: Storage) => state?.entities?.addressSlice?.address
  );

  const displayAddressInMap = () => {
    setMapModalVisible(true);
  };

  return (
    <Pressable
      style={[
        fromStoreAddress?.isActuel ? styles.containerN : styles.container,
      ]}
      onPress={() => onPressAction()}
    >
      <Pressable
        style={styles.viewMapBtn}
        onPress={() => displayAddressInMap()}
      >
        <IconPin name={"eye"} size={20} color={"#000"} />
      </Pressable>
      <View style={styles.addressNameContainer}>
      <IconPin name={"pin"} size={20} color={themeColors.btnGreen} />

        <AppText
          fontSize={14}
          color="#000000"
          fontWeight={400}
          style={{ lineHeight: 24, textAlign: "left" , marginLeft : 8 }}
          numberOfLines={1}
        >
          {addr?.name}
        </AppText>
      </View>

      {selectedAddressSelected ? (
        <View style={styles.addressBadgeWrapper}>
          <Pressable
            style={styles.deleteBtn}
            onPress={() => doDeleteSelectedAddress(addr?.id)}
          >
            <DeleteIcon
              style={{ alignSelf: "center" }}
              name="delete"
              size={24}
            />
          </Pressable>

          <Pressable
            style={styles.addressCheckBtnWrapper}
            onPress={() => {
              doUpdateStatusAddress(addr?.id);
              setSelectAddressSelected(false);
            }}
          >
            <Icon style={{ alignSelf: "center" }} name="check" size={20} />
          </Pressable>
        </View>
      ) : (
        <></>
      )}

      <Modal
        visible={isMapModalVisible}
        transparent={true}
        animationType="slide"
        testID="ModalPicker"
      >
        <View style={styles.modalContent}>
          <MapView
            style={styles.map}
            initialRegion={{
              latitude: addr?.latitude || 37.78825,
              longitude: addr?.longtitude || -122.4324,
              latitudeDelta: 0.0922,
              longitudeDelta: 0.0421,
            }}
          >
            <Marker
              coordinate={{
                latitude: addr?.latitude || 37.78825,
                longitude: addr?.longtitude || -122.4324,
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
      </Modal>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: themeColors.greenBgAddressSelected,
    borderColor: themeColors.btnGreen,
    borderWidth: 1,
    height: WINDOW_HEIGHT * 0.075,
    justifyContent: "space-between",
    alignItems: "flex-start",
    borderRadius: 9,
    marginVertical: 5,
    paddingLeft: 15,
    flexDirection: "row",
  },
  closeWrapper: {
    height: "15%",
    width: "100%",
    position: "absolute",
    zIndex: 2,
    bottom: 0,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "space-around",
    borderTopLeftRadius: 16,

    borderTopRightRadius: 16,
  },
  addressContent: {
    display: "flex",
    flexDirection: "row",
  },
  viewMapBtn: {
    display: "flex",
    position: "absolute",
    height: "100%",
    width: "15%",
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
  containerN: {
    backgroundColor: "#ffff",
    borderColor: "#e1e1e1",
    borderWidth: 1,
    height: WINDOW_HEIGHT * 0.075,
    justifyContent: "space-between",
    alignItems: "flex-start",
    borderRadius: 9,
    marginVertical: 5,
    paddingLeft: 15,
    flexDirection: "row",
  },
  addressNameContainer: {
    alignSelf: "center",
    justifyContent: "flex-start",
    width: "70%",
    flexDirection : "row"
  },
  deleteBtn: {
    width: "15%",
    justifyContent: "center",
    alignItems: "center",
    height: "100%",
    backgroundColor: "#FFECEC",
    borderTopRightRadius: 0,
    borderBottomRightRadius: 0,
    alignContent: "center",
    paddingHorizontal: 15,
  },
  addressCheckBtnWrapper: {
    width: "15%",
    justifyContent: "center",
    alignItems: "center",
    height: "100%",
    borderTopRightRadius: 9,
    borderBottomRightRadius: 9,
    alignContent: "center",
    paddingHorizontal: 15,
    backgroundColor: themeColors.greenBgAddressSelected,
  },
  actionsWrapper: {
    flexDirection: "row",
    height: "100%",
    width: "100%",
  },
  addressBadgeWrapper: {
    width: "100%",
    height: "100%",
    flexDirection: "row",
  },
  modalContent: {
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  map: {
    width: "100%",
    height: "100%",
  },
  closeButton: {
    marginTop: 10,
    padding: 10,
    backgroundColor: "#fff",
    borderRadius: 5,
  },
});

export default SelectedAddressCard;
