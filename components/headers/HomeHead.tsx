import React, { useContext, useEffect, useState } from "react";
import { StyleSheet, View, Pressable, Text, Button } from "react-native";
import { themeColors } from "../../utils/Theme/Colors";
import LocationPin from "react-native-vector-icons/MaterialIcons";
import { AppContextType, AppContext } from "../../utils/Theme/ThemeContext";
import AppText from "../Buttons/AppText";
import { NavigationContext } from "@react-navigation/native";
import { getProfileInfo } from "../../services/User.service";
import getFromSecureStorage from "../../utils/secure-storage/getFromSecureStorage";
import { useSelector, useStore } from "react-redux";
import * as Location from "expo-location";

import {
  checkLocationServices,
  getAddressFromApi,
  getLocation,
  requestLocationPermission,
} from "../../utils";

interface Props {
  setModelHiddenAddress?: (hidden: boolean) => void;
  setModalSwitch: (open: boolean) => void;
}

interface Address {
  name: string;
  isSelected: boolean;
  latitude: number;
  longitude: number;
  id?: string;
}

const HomeHead: React.FC<Props> = ({ setModelHiddenAddress }) => {
  const {
    sellingType,
    setNetworkError,
    isBackground,
    setIsBackground,
    setStatusPermission,
    statusPermission,
  } = useContext(AppContext) as AppContextType;
  const navigation = useContext(NavigationContext);
  const [loading, setLoading] = useState(false);

  const store = useStore();
  const [selectedAddress, setSelectedAddress] = useState<Address | null>(null);

  const location = useSelector(
    (state: any) => state?.entities?.locationSlice?.user
  );
  const addressStore = useSelector(
    (state: any) => state?.entities?.addressSlice?.address
  );
  const storeList = useSelector(
    (state: any) => state?.entities?.storeSlice?.store
  );
  const accountStatus = useSelector(
    (state: any) => state?.entities?.accountStatusSlice?.status
  );

  useEffect(() => {
    if (accountStatus && sellingType === "delivery") {
      fetchProfileInfo();
    }
  }, [accountStatus, sellingType]);

  const fetchProfileInfo = async () => {
    const phone = await getFromSecureStorage("phoneNumber");
    const token = await getFromSecureStorage("token");

    try {
      const response = await getProfileInfo(phone, token);
      if (response?.status === 500) {
        setNetworkError(true);
        return;
      }

      if (response?.success) {
        const selectedAddress = response?.content?.client?.adresses?.find(
          (addr: Address) => addr.isSelected
        );
        if (selectedAddress) {
          updateAddressInStore(selectedAddress);
        } else if (location?.latitude && location?.longitude) {
          requestLocationPermission(
            setStatusPermission,
            store,
            setLoading,
            navigation,
            () => {}
          );
        }
      }
    } catch (error) {
      console.error("Error fetching profile info:", error);
    }
  };

  const fetchLocation = async () => {
    try {
      const locationData = await getLocation(setIsBackground);
      if (locationData) {
        const { latitude, longitude } = locationData.coords;
        const addressName = await fetchAddressFromCoords(latitude, longitude);

        updateLocationInStore(latitude, longitude, addressName);
      }
    } catch (error) {
      console.error("Error fetching location:", error);
    }
  };

  const fetchAddressFromCoords = async (
    latitude: number,
    longitude: number
  ) => {
    try {
      const response: any = await getAddressFromApi(latitude, longitude);
      const addressName: any =
        response?.results?.[0]?.formatted_address?.substring(1, 45);

      const newAddress: Address = {
        name: addressName,
        latitude,
        longitude,
        isSelected: true,
      };
      setSelectedAddress(newAddress);
      updateAddressInStore(newAddress);

      return addressName;
    } catch (error) {
      console.error("Error fetching address from coordinates:", error);
    }
  };

  const updateAddressInStore = (address: Address) => {
    store.dispatch({
      type: "addressSlice/setAddress",
      payload: { selected: address },
    });
  };

  const updateLocationInStore = (
    latitude: number,
    longitude: number,
    name: string
  ) => {
    store.dispatch({
      type: "locationSlice/setLocation",
      payload: { latitude, longtitude: longitude, name },
    });
  };

  const handlePressLocation = () => {
    if (sellingType === "delivery") {
      setModelHiddenAddress?.(true);
    } else {
      navigation.navigate("PizzaStore");
    }
  };
  const checkLocationPermission = async (): Promise<boolean> => {
    try {
      // Request location permissions
      const { status } = await Location.requestForegroundPermissionsAsync();

      // Check if permission is granted
      setStatusPermission(status);
      return status === "granted";
    } catch (error) {
      console.error("Error checking location permissions:", error);
      return false;
    }
  };

  useEffect(() => {
    checkLocationPermission();
  }, []);

  const getLocationAction = () => {
    requestLocationPermission(
      setStatusPermission,
      store,
      setLoading,
      navigation,
      () => {}
    );
  };
  console.log("addressStore?.name" , addressStore?.name , location);
  
  console.log("statis" , statusPermission);
  
  const renderDeliveryDetails = () => (
    <View style={styles.textWrapper}>
      <AppText fontSize={14} fontWeight={600} style={styles.textLeft}>
        Delivery
      </AppText>
      <View>
        {!Boolean(statusPermission) ? (
          <Text>Checking permission...</Text>
        ) : statusPermission != "denied" ? (
          <Text>
            {" "}
            {addressStore?.name ||
              selectedAddress?.name || location?.name ||
              "Fetching address..."}
          </Text>
        ) : (
          <Pressable style={styles.btnLoc} onPress={() => getLocationAction()}>
            <AppText>Autoriser localisation</AppText>
          </Pressable>
        )}
      </View>
    </View>
  );

  const renderPickupDetails = () => (
    <View style={styles.textWrapper}>
      <AppText fontSize={14} fontWeight={600} style={styles.textLeft}>
        Pickup
      </AppText>
      <AppText
        fontSize={12}
        fontWeight={400}
        style={styles.subText}
        numberOfLines={1}
      >
        {storeList?.store?.name || "Please select a store"}
      </AppText>
    </View>
  );

  return (
    <View>
      {accountStatus && (
        <View style={styles.container}>
          {statusPermission != "denied" ? (
            <Pressable style={styles.button} onPress={handlePressLocation}>
              {sellingType === "delivery"
                ? renderDeliveryDetails()
                : renderPickupDetails()}

              <LocationPin
                name="location-pin"
                size={22}
                color={themeColors.btnGreen}
                style={styles.icon}
              />
            </Pressable>
          ) : (
            <Pressable
              style={styles.btnLoc}
              onPress={() => getLocationAction()}
            >
              <AppText color={"#CC4342"} style={{ color: "#CC4342" }}>
                Autoriser localisation
              </AppText>
              <LocationPin
                name="location-pin"
                size={22}
                color={"#CC4342"}
                style={styles.icon}
              />
            </Pressable>
          )}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 10,
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 50,
    paddingHorizontal: 10,
    height: 40,
  },
  textWrapper: {
    flex: 1,
  },
  textLeft: {
    textAlign: "left",
  },
  subText: {
    textAlign: "left",
    lineHeight: 18,
  },
  icon: {
    marginLeft: 10,
  },
  btnLoc: {
    backgroundColor: "#f5d9d9",
    borderRadius: 9,
    borderWidth: 1,
    borderColor: "#CC4342",
    flexDirection: "row",
    display: "flex",
    alignContent: "center",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 10,
    width: "70%",
    alignSelf: "center",
  },
});

export default HomeHead;
