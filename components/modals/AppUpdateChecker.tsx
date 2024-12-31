import React, { useEffect, useState } from "react";
import { View, Text, Modal, TouchableOpacity, Linking, StyleSheet } from "react-native";
import { getVersion } from "react-native-device-info";

const AppUpdateChecker = () => {
  const [updatePromptVisible, setUpdatePromptVisible] = useState(false);
  const [currentVersion, setCurrentVersion] = useState("");
  const [latestVersion, setLatestVersion] = useState("");

  const checkForUpdate = async () => {
    try {
      const response = await fetch(
        "http://142.112.52.234:6001/Client/VersionCodes"
      );
      const res = await response.json();
      const currentAppVersion = getVersion();
      setCurrentVersion(currentAppVersion);
      setLatestVersion(res.content.latestVersion);

      console.log(res.content.latestVersion, currentAppVersion);

      // Check for force update
      if (
        currentAppVersion !== res.content.latestVersion &&
        res.content.forceUpdate
      ) {
        setUpdatePromptVisible(true); // Show the modal if update is required
      } else {
        setUpdatePromptVisible(false);
      }
    } catch (error) {
      console.error("Error checking for update:", error);
    }
  };

  useEffect(() => {
    checkForUpdate();
  }, []);

  return (
    <View style={styles.container}>
      {/* Optional Text Display */}
      <Text>Current Version: {currentVersion}</Text>
      <Text>Latest Version: {latestVersion}</Text>

      {/* Update Modal */}
      <Modal
        visible={updatePromptVisible}
        transparent={true}
        animationType="slide"
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Update Required</Text>
            <Text style={styles.modalMessage}>
              A new version of the app is available. Please update to continue.
            </Text>

            {/* Update Now Button */}
            <TouchableOpacity
              style={styles.updateButton}
              onPress={() =>
                Linking.openURL(
                  "https://play.google.com/store/apps/details?id=com.imaxeam01.pizzaappmobileclient"
                )
              }
            >
              <Text style={styles.updateButtonText}>Update Now</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default AppUpdateChecker;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F5F5F5",
  },
  modalContainer: {
    flex: 1,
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
