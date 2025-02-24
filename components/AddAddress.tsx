import { useEffect, useRef, useState } from "react";
import { Pressable, Text, View, StyleSheet } from "react-native";
import MapView, { Marker } from "react-native-maps";
import { useSelector } from "react-redux";
import { themeColors } from "../utils/Theme/Colors";
import AppTextInput from "./Buttons/AppTextInput";
import React from "react";

interface props {
  setIsAddAddress: (args: boolean) => void;
}

const AddAddress = ({ setIsAddAddress }: props) => {
  const mapRef = useRef(null);

  const state = useSelector(
    (state: Storage) => state?.entities?.locationSlice?.user
  );
  const [region, setRegion] = useState({
    latitude: 35.825603,
    longitude: 10.608395,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  });

  useEffect(() => {
    if (state.latitude && state.longitude) {
      if (state.latitude !== "" && state.longtitude != "") {
        setRegion({ ...state, latitudeDelta: 0.0922, longitudeDelta: 0.0421 });
      }
    }
  }, []);

  return (
    <View testID="container-add-address-test-id" style={styles.modalWrapper}>
      <Text style={styles.addressText}>Address </Text>
      <AppTextInput
        textAlignVertical="center"
        inputStyle={styles.input}
        placeholder="N452 Rue Cote d'Azure Sahloul"
      />
      <View style={styles.mapWrapper}>
        <MapView
          style={styles.map}
          ref={mapRef}
          region={region}
          onRegionChangeComplete={(newRegion) => {
            setRegion(newRegion);
            mapRef.current.animateToRegion(newRegion, 500);
          }}
        >
          <Marker
            coordinate={{
              latitude: region.latitude,
              longitude: region.longitude,
            }}
          />
        </MapView>

        <Pressable
          testID="btn-save-add-address-test-id"
          style={styles.btnSavePressable}
          onPress={() => setIsAddAddress(false)}
        >
          <Text style={styles.btnSaveText}>Save</Text>
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  map: {
    height: "100%",
    width: "100%",
    borderRadius: 16,
  },
  mapWrapper: {
    height: "90%",
    width: "90%",
    alignSelf: "center",
    borderRadius: 16,
    backgroundColor: "pink",
  },
  modalWrapper: { height: "50%", width: "100%" },
  addressText: {
    fontSize: 18,
    fontWeight: "700",
    marginLeft: 18,
    marginBottom: 5,
  },
  btnSavePressable: {
    height: 48,
    width: "90%",
    alignSelf: "center",
    justifyContent: "center",
    backgroundColor: themeColors.btnGreen,
    bottom: 0,

    borderRadius: 6,
    borderColor: themeColors.btnGreen,
    borderStyle: "solid",
    alignItems: "center",
    marginTop: 40,
    borderWidth: 2,
  },
  btnSaveText: {
    fontSize: 20,
    fontWeight: "700",
    color: themeColors.whiteColor,
  },
  input: {
    height: 65,
    width: "90%",
    alignSelf: "center",
    borderColor: themeColors.grayBorderInput,
    borderWidth: 1,
    borderRadius: 14,
    marginBottom: 10,
  },
});

export default AddAddress;
