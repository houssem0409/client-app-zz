import React, { useEffect, useState } from "react";
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  TouchableWithoutFeedback,
  Keyboard
} from "react-native";
import { createPaymentIntent } from "../../services/Order.service";
import {
  initPaymentSheet,
  presentPaymentSheet,
} from "@stripe/stripe-react-native";
import { LinearGradient } from "expo-linear-gradient";
import getFromSecureStorage from "../../utils/secure-storage/getFromSecureStorage";
import ZZWalletIcon from "./../../assets/ZZWalletIconSmall.svg";

interface CheckOutPayProps {
  isVisible: boolean;
  onClose: () => void;
  onRecharge: (amount: number) => void;
  setModalIsVisible: (args: any) => void;
}

const CheckOutPay = ({
  isVisible,
  onClose,
  onRecharge,
  setModalIsVisible,
}: any) => {
  const [amount, setAmount] = useState<string>("0");
  const [clientSecret, setClientSecret] = useState<string | null>(null);

  // Initialize payment sheet after clientSecret is set
  const initializePaymentSheet = async (clientSecret: string) => {
    console.log("dddd" , clientSecret);
    
    const { error } = await initPaymentSheet({
      paymentIntentClientSecret: clientSecret,
      merchantDisplayName: "Your App Name",
    });

    if (error) {
      console.error("Error initializing payment sheet:", error);
    }
    checkout();
  };

  const checkout = async () => {
    if (!clientSecret) return;

    const { error } = await presentPaymentSheet();

    if (error) {
      console.error(`Error presenting payment sheet: ${error.message}`);
    } else {
      setModalIsVisible(true);

      console.log("Payment successful!");
      onRecharge(parseFloat(amount)); // Handle recharge on successful payment
    }
  };

  const fetchPaymentIntent = async (amount: any, publicKey: any) => {
    console.log("amount" , typeof amount.toFixed(2));
    const convAmount = Math.round(amount * 100);
    const bodyData = {
      amount: convAmount,
      currency: "CAD",
      receiverPublicKey: publicKey,
      note: "stripe-payment",
    };
    const result = await createPaymentIntent(bodyData); // USD for payment
      console.log("result" , result);
      
    if (result.success) {
      const secret = result.content.content.clientSecret;
      console.log("secret" , secret);
      
      setClientSecret(secret); // Save clientSecret from the result
      onClose();
      // Initialize the payment sheet once the client secret is fetched
      initializePaymentSheet(secret);
    } else {
      console.error("Error fetching payment intent:", result.message);
    }
  };

  // Trigger payment intent fetch when amount changes
  useEffect(() => {
    if (clientSecret) {
      initializePaymentSheet(clientSecret); // Only initialize when clientSecret is set
    }
  }, [clientSecret]);

  const handleRecharge = async () => {
    const amountNumber = parseFloat(amount);
    if (isNaN(amountNumber) || amountNumber <= 0) {
      alert("Please enter a valid amount");
      return;
    }
    const publicKey = await getFromSecureStorage("publicKey");
    fetchPaymentIntent(amountNumber, publicKey); // Fetch payment intent when user presses recharge
  };

  return (
    <View style={styles.modalContainer}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        <LinearGradient
          colors={["#F9F9F9", "#C6F4E9"]}
          style={styles.modalContent}
        >
          <Text style={styles.title}>Recharge</Text>

          <Text style={styles.label}>Montant</Text>
          <TextInput
            style={styles.input}
            value={amount}
            onChangeText={setAmount}
            keyboardType="numeric"
            placeholder="0 "
          />

          <Text style={styles.infoText}>
            *Les <Text style={styles.coinsText}>Coins</Text> sont vos points
            d'achat disponibles sur votre compte.
          </Text>

          <Text style={styles.exchangeRate}>
            1 = 0.98 <ZZWalletIcon style={{ height: 20, width: 20 }} />
          </Text>

          <TouchableOpacity
            style={styles.rechargeButton}
            onPress={handleRecharge}
          >
            <Text style={styles.buttonText}>Recharge</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
            <Text style={styles.buttonText}>Annuler</Text>
          </TouchableOpacity>
        </LinearGradient>
      </TouchableWithoutFeedback>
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
  input: {
    width: "100%",
    height: 40,
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: 5,
    marginBottom: 15,
    paddingLeft: 10,
    fontSize: 16,
  },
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
    backgroundColor: "#ccc",
    paddingVertical: 12,
    borderRadius: 5,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default CheckOutPay;
