import React from "react";
import SVGImgWallet from "./../../assets/wallet-icon.svg";

import { Modal, View, Text, TouchableOpacity, StyleSheet } from "react-native";

interface RechargeSuccessModalProps {
  visible: boolean;
  onClose: () => void;
}

const RechargeSuccessModal: React.FC<RechargeSuccessModalProps> = ({
  visible,
  onClose,
}) => {
  return (
    <Modal transparent visible={visible} animationType="fade">
      <View style={styles.modalBackground}>
        <View style={styles.modalContainer}>
          <Text style={styles.title}>Recharge Successful</Text>

          {/* Wallet Image */}
          <View style={styles.content}>
            <SVGImgWallet />
            <Text style={styles.amount}>
              <Text style={styles.bold}></Text>le montant a été ajouté s'il vous
              plaît rechargez votre portefeuille
            </Text>
          </View>

          {/* Close Button */}
          <TouchableOpacity onPress={onClose}>
            <Text style={styles.closeButton}>Close</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default RechargeSuccessModal;

const styles = StyleSheet.create({
  modalBackground: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContainer: {
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    paddingVertical: 20,
    paddingHorizontal: 30,
    alignItems: "center",
    width: "80%",
    elevation: 5,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#008067",
    marginBottom: 15,
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  walletIcon: {
    width: 24,
    height: 24,
    marginRight: 10,
  },
  amount: {
    fontSize: 16,
    color: "#333333",
  },
  bold: {
    fontWeight: "bold",
  },
  closeButton: {
    fontSize: 16,
    color: "#A0A0A0",
    fontWeight: "600",
  },
});
