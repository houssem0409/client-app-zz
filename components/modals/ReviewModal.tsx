import React, { useEffect, useState } from "react";
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Keyboard,
  TouchableWithoutFeedback,
  ScrollView,
} from "react-native";
import AnimatedLottieView from "lottie-react-native";

import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { getQteReview, submitReview } from "../../services/User.service";
import getFromSecureStorage from "../../utils/secure-storage/getFromSecureStorage";
import { AppContext, AppContextType } from "../../utils/Theme/ThemeContext";
import Staro from "react-native-vector-icons/AntDesign";

interface ReviewModalProps {
  onClose: any;
  orderId: any;
}

const steps = [
  {
    question: "How Was Your Delivery Experience?",
    image: "https://via.placeholder.com/100", // Replace with delivery icon URL
    questionType: "deliveryFeedback",
  },
  {
    question: "How Was the Food Quality?",
    image: "https://via.placeholder.com/100", // Replace with food quality icon URL
    questionType: "appFeedback",
  },
  {
    question: "How Was the Customer Service?",
    image: "https://via.placeholder.com/100", // Replace with customer service icon URL
    questionType: "pizzaFeedback",
  },
];

const ReviewModal: React.FC<ReviewModalProps> = ({ onClose, orderId }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [currentReview, setCurrentReview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [ratings, setRatings] = useState<number[]>(Array(steps.length).fill(0));
  const [feedbacks, setFeedbacks] = useState<string[]>(
    Array(steps.length).fill("")
  );

  const [stepsQte, setStepsQte] = useState([]);
  const { setNetworkError } = React.useContext(AppContext) as AppContextType;

  const doGetReviewQte = async () => {
    setLoading(true);
    const token = await getFromSecureStorage("token");
    const country = await getFromSecureStorage("country");
    getQteReview(country, orderId, token)
      .then((response: any) => {
        setLoading(false);

        if (response.status == 500) {
          setNetworkError(true);
          return;
        }
        if (!response.success) {
          return;
        }

        if (response.success) {
          setStepsQte(response.content);
        }
      })
      .catch((error) => {
        setLoading(false);

        console.log(error);
      });
  };

  const handleStarPress = (index: number) => {
    const updatedRatings = [...ratings];
    updatedRatings[currentStep] = index + 1;
    setRatings(updatedRatings);
  };

  const handleNext = (review: any) => {
    setCurrentReview(review);
    if (currentStep < stepsQte.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      doSubmitReview();
    }
  };

  const handleFeedbackChange = (text: string) => {
    const updatedFeedbacks = [...feedbacks];
    updatedFeedbacks[currentStep] = text;
    setFeedbacks(updatedFeedbacks);
  };

  const doSubmitReview = async () => {
    setLoading(true);
    const token = await getFromSecureStorage("token");
    const getArrayData = () => {
      return stepsQte.map((feed, index) => ({
        id: feed.id,
        comments: feedbacks[index],
        rating: ratings[index],
      }));
    };
    const bodyData = getArrayData();

    submitReview(orderId, bodyData, token)
      .then((response) => {
        setLoading(false);

        if (response.status == 500) {
          setNetworkError(true);
          return;
        }
        if (!response.success) {
          return;
        }

        if (response.success) {
          onClose();
          setStepsQte(response.content);
        }
      })
      .catch((error) => {
        setLoading(false);

        console.log(error);
      });
  };

  useEffect(() => {
    doGetReviewQte();
  }, []);

  return (
    <KeyboardAvoidingView style={styles.overlay} behavior="padding">
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      {loading ? (
        <LinearGradient style={styles.container} colors={["#F9F9F9", "#C6F4E9"]}>
          <AnimatedLottieView
            source={require("./../../assets/lottie-animations/LoadingAnimation.json")}
            autoPlay
            loop
            style={styles.animationLoadStyle}
          />
        </LinearGradient>
      ) : (
        <LinearGradient style={styles.container} colors={["#F9F9F9", "#C6F4E9"]}>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <Ionicons name="close" size={24} color="black" />
          </TouchableOpacity>

          <ScrollView
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <Text style={styles.title}>Donnez-nous votre avis</Text>

            <View style={styles.imgContent}>
              {stepsQte?.[currentStep]?.questionType == "DeliveryFeedback" ? (
                <AnimatedLottieView
                  source={require("./../../assets/delivery.json")}
                  autoPlay
                  loop
                  style={styles.animation}
                />
              ) : stepsQte?.[currentStep]?.questionType == "AppFeedback" ? (
                <AnimatedLottieView
                  source={require("./../../assets/pizzaSatisfaction.json")}
                  autoPlay
                  loop
                  style={styles.animation}
                />
              ) : (
                <AnimatedLottieView
                  source={require("./../../assets/pizzaCondition.json")}
                  autoPlay
                  loop
                  style={styles.animation}
                />
              )}
            </View>

            <Text style={styles.question}>{stepsQte?.[currentStep]?.question}</Text>

            <View style={styles.starsContainer}>
              {[...Array(5)].map((_, index) => (
                <TouchableOpacity key={index} onPress={() => handleStarPress(index)}>
                  <Staro
                    name="star"
                    size={38}
                    color={index < ratings[currentStep] ? "#FEBF3F" : "#CCCCCC"}
                  />
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.feedbackText}>
              {ratings[currentStep] > 0
                ? ["Poor", "Okay", "Good", "Very Good", "Excellent"][ratings[currentStep] - 1]
                : ""}
            </Text>

            <TextInput
              style={styles.textInput}
              placeholder="Votre explication"
              value={feedbacks[currentStep]}
              onChangeText={handleFeedbackChange}
              multiline
            />

            <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
              <Text style={styles.nextButtonText}>
                {currentStep < stepsQte.length - 1 ? "Suivant" : "Submit"}
              </Text>
            </TouchableOpacity>

            {currentStep === stepsQte.length - 1 && (
              <TouchableOpacity onPress={onClose}>
                <Text style={styles.skipText}>Skip</Text>
              </TouchableOpacity>
            )}
          </ScrollView>
        </LinearGradient>
      )}
    </TouchableWithoutFeedback>
  </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "flex-end",
    alignItems: "center",
  },
  scrollContent: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "space-between",
    paddingBottom: 20,
  },
  container: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    height: "85%",
    width: "95%",
    padding: 20,
    alignItems: "center",
  },
  imgContent: {
    width: "50%", // Full width of the parent container
    height: 120, // Adjust height as needed
    alignItems: "center", // Center content horizontally
    justifyContent: "center", // Center content vertically
    overflow: "hidden", // Prevent images from overflowing
  },

  animationLoadStyle: {
    alignSelf: "center",
    width: 120,
    height: "100%",
    right: 0,
    top: -49,
  },
  closeButton: {
    alignSelf: "flex-end",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },
  icon: {
    width: 100,
    height: 100,
    marginBottom: 20,
  },
  question: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 10,
  },
  starsContainer: {
    flexDirection: "row",
    justifyContent: "space-evenly",

    marginBottom: 10,
    width: "80%",
  },
  feedbackText: {
    fontSize: 14,
    color: "#777",
    marginBottom: 10,
  },
  textInput: {
    borderWidth: 1,
    borderColor: "#CCCCCC",
    borderRadius: 5,
    padding: 10,
    width: "100%",
    height: 100,
    textAlignVertical: "top",
    marginBottom: 20,
  },
  nextButton: {
    backgroundColor: "#159B7B",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
    marginBottom: 10,
    width: "100%",
    alignItems: "center",
  },
  nextButtonText: {
    color: "white",
    fontSize: 16,
  },
  skipText: {
    color: "#707070",
    fontSize: 16,
    marginTop: 10,
  },
  animation: {
    alignSelf: "center",
    width: "50%",
    height: "60%",
    justifyContent: "center",
    alignItems: "center",
  },
});

export default ReviewModal;
