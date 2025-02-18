import React, { useEffect, useState } from "react";
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  TouchableWithoutFeedback,
  Keyboard,
} from "react-native";
import { createPaymentIntent } from "../../services/Order.service";
import {
  initPaymentSheet,
  presentPaymentSheet,
} from "@stripe/stripe-react-native";
import { LinearGradient } from "expo-linear-gradient";
import getFromSecureStorage from "../../utils/secure-storage/getFromSecureStorage";
import ZZWalletIcon from "./../../assets/ZZWalletIconSmall.svg";
import ModalNotificationError from "./ModalNotificationError";
import { err } from "react-native-svg";
import StoreClosedInfo from "./StoreClosedInfo";
import CloseIcon from "react-native-vector-icons/AntDesign";
import LottieView from "lottie-react-native";
import { postRechargeRequest } from "../../services/User.service";
import { AppContext, AppContextType } from "../../utils/Theme/ThemeContext";

interface CheckOutPayProps {
  isVisible: boolean;
  onClose: () => void;
  onRecharge: (amount: number) => void;
  setModalIsVisible: (args: any) => void;
  rechargeRequest: any;
}

const CheckOutPay = ({
  isVisible,
  onClose,
  onRecharge,
  setModalIsVisible,
  rechargeRequest,
  setMessage
}: any) => {
  const [amount, setAmount] = useState<string>("0");
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [modalError, setModalError] = useState(false);
  const [loading, setLoading] = useState(false);
  const { setNetworkError, setScreenRedirection, currentStatusLocation } =
    React.useContext(AppContext) as AppContextType;
  const RechargeCreditCard = async () => {
    setLoading(true);
    const amountNumber = parseFloat(amount);
    if (isNaN(amountNumber) || amountNumber <= 0) {
      alert("Please enter a valid amount");
      return;
    }
    const publicKey = await getFromSecureStorage("publicKey");
    fetchPaymentIntent(amountNumber, publicKey); // Fetch payment intent
  };
  // In
  //
  // itialize payment sheet after clientSecret is set
  const handleRecharge = () => {
    if (rechargeRequest) {
      console.log("amount ====>", amount);
      doRechargeRequest(amount);
    } else {
      RechargeCreditCard();
    }
  };

  const doRechargeRequest = async (amount: any) => {
    setLoading(true);

    const phoneNumber = await getFromSecureStorage("phoneNumber");
    const data = {
      phoneNumber: phoneNumber,
      amount: Number(amount),
      note: "Recharge request",
    };
    console.log("data", data);

    postRechargeRequest(data)
      .then((response) => {
        setLoading(false);

        if (!response.success && response.status == 500) {
          setLoading(false);
          setNetworkError(true);
          return;
        }

        if (response.success) {
          onClose();
          setModalIsVisible(true)
          setMessage("Votre Demande de recharge a été envoyer avec success")
        }
      })
      .catch((error) => {
        console.log("errror", error);

        setLoading(false);
      });
  };

  const fetchPaymentIntent = async (amount: any, publicKey: any) => {
    const convAmount = Math.round(amount * 100);
    const bodyData = {
      amount: convAmount,
      currency: "CAD",
      receiverPublicKey: publicKey,
      note: "stripe-payment",
    };
    const result = await createPaymentIntent(bodyData);

    if (result.success) {
      const secret = result.content.content.clientSecret;

      setClientSecret(secret); // Save clientSecret and wait for state update

      // Ensure we initialize only after setting clientSecret
      setTimeout(() => {
        initializePaymentSheet(secret);
      }, 500);
      setLoading(false);
    } else {
      console.error("Error fetching payment intent:", result.message);
      setError("Le montant doit être supérieur à 0.5.");
      setModalError(true);
      setLoading(false);
    }
  };

  // Ensure the payment sheet is initialized before presenting it
  const checkout = async () => {
    if (!clientSecret) return;

    const { error } = await presentPaymentSheet();

    if (error) {
      console.error(`Error presenting payment sheet: ${error.message}`);
    } else {
      setModalIsVisible(true);
      setMessage("Le montant a été ajouté. S'il vous plaît, rafraîchissez votre portefeuille.")

      onRecharge(parseFloat(amount)); // Handle recharge on successful payment
    }
  };

  const initializePaymentSheet = async (clientSecret: string) => {
    const { error } = await initPaymentSheet({
      paymentIntentClientSecret: clientSecret,
      merchantDisplayName: "Your App Name",
    });

    if (error) {
      setModalError(true);
      setError("Error initializing payment sheet");
      console.error("Error initializing payment sheet:", error);
    } else {
      checkout(); // Only call checkout after a successful init
    }
  };

  return (
    <View style={styles.modalContainer}>
      {loading ? (
        <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
          <LinearGradient
            colors={["#F9F9F9", "#C6F4E9"]}
            style={styles.modalContent}
          >
            <View
              style={{
                height: "100%",
                width: "100%",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <LottieView
                source={require("./../../assets/lottie-animations/LoadingAnimation.json")}
                autoPlay
                loop
                style={{
                  alignSelf: "center",
                  height: 60,
                  width: 60,
                  marginHorizontal: 3,
                }}
              />
            </View>
          </LinearGradient>
        </TouchableWithoutFeedback>
      ) : (
        <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
          <LinearGradient
            colors={["#F9F9F9", "#C6F4E9"]}
            style={styles.modalContent}
          >
            <View
              style={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "space-between",
                width: rechargeRequest ? "80%" : "65%",
                alignSelf: "flex-end",
              }}
            >
              <Text style={styles.title}>
                {rechargeRequest ? "Demande" : ""} Recharge
              </Text>
              <CloseIcon name="close" size={22} onPress={() => onClose()} />
            </View>

            <Text style={styles.label}>Montant</Text>
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.input}
                value={amount}
                onChangeText={setAmount}
                keyboardType="numeric"
                placeholder="0"
                placeholderTextColor="#C4C4C4"
              />
              <Text style={styles.currency}>zz</Text>
            </View>

            <Text style={styles.infoText}>
              *Les <Text style={styles.coinsText}>Coins</Text> sont vos points
              d'achat disponibles sur votre compte.
            </Text>
            {rechargeRequest ? (
              <Text style={styles.exchangeRate}>
                1 dt = 1 <ZZWalletIcon style={{ height: 20, width: 20 }} />
              </Text>
            ) : (
              <Text style={styles.exchangeRate}>
                1 = 0.98 <ZZWalletIcon style={{ height: 20, width: 20 }} />
              </Text>
            )}

            <TouchableOpacity
              style={styles.rechargeButton}
              onPress={handleRecharge}
            >
              <Text style={styles.buttonText}>Recharge</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
              <Text style={styles.buttonTextCancel}>Annuler</Text>
            </TouchableOpacity>
          </LinearGradient>
        </TouchableWithoutFeedback>
      )}
      <Modal
        visible={modalError}
        transparent={true}
        animationType="fade"
        testID="ModalPicker"
      >
        <StoreClosedInfo close={setModalError} message={error} />
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "center",
    width: "100%",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  modalContent: {
    width: "98%",
    height: "60%",
    padding: 20,
    backgroundColor: "#fff",
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    alignItems: "center",
    justifyContent: "space-between",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  label: {
    fontSize: 18,
    marginBottom: 10,
  },
  // input: {
  //   width: "100%",
  //   height: 40,
  //   borderColor: "#ccc",
  //   borderWidth: 1,
  //   borderRadius: 5,
  //   marginBottom: 15,
  //   paddingLeft: 10,
  //   fontSize: 16,
  // },
  infoText: {
    fontSize: 14,
    color: "#777",
    textAlign: "center",
    marginBottom: 10,
  },
  coinsText: {
    fontWeight: "bold",
  },
  exchangeRate: {
    fontSize: 14,
    color: "#777",
    marginBottom: 20,
    alignContent: "center",
    alignItems: "center",
    justifyContent: "center",
  },
  rechargeButton: {
    width: "100%",
    backgroundColor: "#159B7B",
    paddingVertical: 12,
    borderRadius: 5,
    alignItems: "center",
    marginBottom: 10,
  },
  cancelButton: {
    width: "100%",
    paddingVertical: 12,
    borderRadius: 5,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  buttonTextCancel: {
    color: "#707070",
    fontSize: 16,
    fontWeight: "bold",
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E0E0E0",
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: "#FFFFFF",
    width: "60%", // Adjust width as needed
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3, // For Android shadow
  },
  input: {
    flex: 1,
    fontSize: 18,
    color: "#707070",
    textAlign: "center",
  },
  currency: {
    fontSize: 18,
    color: "#C4C4C4",
    marginLeft: 5,
  },
});

export default CheckOutPay;
