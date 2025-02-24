import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  Linking,
  StyleSheet,
  Platform,
} from "react-native";
import { getVersion } from "react-native-device-info";
import { API } from "../../config/baseApi";

const AppUpdateChecker = () => {
  // const checkForUpdate = async () => {
  //   try {
  //     const response = await fetch(
  //       "http://142.112.52.234:6001/Client/VersionCodes"
  //     );
  //     const res = await response.json();
  //     const currentAppVersion = getVersion();

  //     // Check for force update
  //     if (
  //       currentAppVersion !== res.content.latestVersion &&
  //       res.content.forceUpdate
  //     ) {
  //       setUpdatePromptVisible(true); // Show the modal if update is required
  //     } else {
  //       setUpdatePromptVisible(false);
  //     }
  //   } catch (error) {
  //     console.error("Error checking for update:", error);
  //   }
  // };

  const handleUpdatePress = () => {
    const appStoreUrl =
      Platform.OS === "ios"
        ? "https://apps.apple.com/us/app/pizzaie/id6736482961" // Replace with your App Store URL
        : "https://play.google.com/store/apps/details?id=com.imaxeam01.pizzaappmobileclient"; // Replace with your Play Store URL

    Linking.openURL(appStoreUrl).catch((err) =>
      console.error("Failed to open store URL:", err)
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <Text style={styles.modalTitle}>Update Required</Text>
          <Text style={styles.modalMessage}>
            A new version of the app is available. Please update to continue.
          </Text>

          {/* Update Now Button */}
          <TouchableOpacity
            style={styles.updateButton}
            onPress={() => handleUpdatePress()}
          >
            <Text style={styles.updateButtonText}>Update Now</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default AppUpdateChecker;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  modalContainer: {
    flex: 1,
    height: "100%",
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)", // Semi-transparent background
  },
  modalContent: {
    width: "80%",
    backgroundColor: "white",
    padding: 20,
    borderRadius: 10,
    alignItems: "center",
    elevation: 5,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },
  modalMessage: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 20,
  },
  updateButton: {
    backgroundColor: "#FF5733",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
  },
  updateButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
});
