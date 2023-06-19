import React from "react";
import { View, StyleSheet, ImageBackground, Pressable } from "react-native";
import { NavigationContext } from "@react-navigation/native";
import AppText from "../components/Buttons/AppText";
import { WINDOW_HEIGHT, WINDOW_WIDTH } from "@gorhom/bottom-sheet";
import { useSelector } from "react-redux";
import * as Location from "expo-location";
import Swiper from "react-native-swiper";
import { Icon } from "react-native-vector-icons/Icon";
import IconInvoice from "react-native-vector-icons/Entypo";
import OrderPlacedImageSmall from "../assets/OrderPlacedImageSmall.svg";
import OrderAcceptedImageSmall from "../assets/OrderAcceptedImageSmall.svg";
import OrderConfirmedImageSmall from "../assets/OrderConfirmedImageSmall.svg";
import OrderReadyImageSmall from "../assets/OrderReadyImageSmall.svg";
import OrderPickedImageSmall from "../assets/OrderPickedImageSmall.svg";
import OrderDeliveredImageSmall from "../assets/OrderDeliveredImageSmall.svg";

const SwipperTrack = () => {
  const navigation: any = React.useContext(NavigationContext);
  const completed = useSelector(
    (state: Storage) => state.entities.completedProfileSlice.completed
  );

  return (
    <View style={{ flex: 1 }}>
      <Swiper
        activeDotColor="green"
        loop={false}
        dotStyle={{ marginTop: 100 }}
        activeDotStyle={{ marginTop: 100 }}
      >
        <View
          style={{
            flex: 1,
            height: "100%",
            marginHorizontal: 10,
          }}
        >
          <View
            style={{
              height: "70%",
              backgroundColor: "#FEBF3F",
              borderRadius: 8,
            }}
          >
            <View
              style={{
                padding: 5,
                paddingTop: 15,
                flexDirection: "row",
                justifyContent: "space-between",
                paddingHorizontal: 35,
                borderTopRightRadius: 8,
                borderTopLeftRadius: 8,
              }}
            >
              <AppText fontSize={10} fontWeight={700}>
                ORDER N° 177
              </AppText>
              <View style={{ flexDirection: "row" }}>
                <View style={{ marginHorizontal: 5 }}>
                  <IconInvoice name="text-document" />
                </View>
                <AppText fontSize={10} fontWeight={700}>
                  Facture
                </AppText>
              </View>
            </View>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-around",
                marginTop: 10,
              }}
            >
              <View style={{ justifyContent: "flex-end" }}>
                <OrderPlacedImageSmall />
                <AppText style={{ marginTop: 5 }} fontSize={7} fontWeight={700}>
                  PLACEE
                </AppText>
              </View>
              <View style={{ justifyContent: "flex-end" }}>
                <OrderAcceptedImageSmall />
                <AppText style={{ marginTop: 5 }} fontSize={7} fontWeight={700}>
                  ACCEPTEE
                </AppText>
              </View>
              <View style={{ justifyContent: "flex-end" }}>
                <OrderConfirmedImageSmall />
                <AppText style={{ marginTop: 5 }} fontSize={7} fontWeight={700}>
                  EN COURS
                </AppText>
              </View>
              <View style={{ justifyContent: "flex-end" }}>
                <OrderReadyImageSmall />
                <AppText style={{ marginTop: 5 }} fontSize={7} fontWeight={700}>
                  PRETE
                </AppText>
              </View>
              <View style={{ justifyContent: "flex-end" }}>
                <OrderPickedImageSmall />
                <AppText style={{ marginTop: 5 }} fontSize={7} fontWeight={700}>
                  EN ROUTE
                </AppText>
              </View>
              <View style={{ justifyContent: "flex-end" }}>
                <OrderDeliveredImageSmall />
                <AppText style={{ marginTop: 5 }} fontSize={7} fontWeight={700}>
                  DELIVREE
                </AppText>
              </View>
            </View>

            <View>
              <View
                style={{
                  width: "90%",
                  height: 0,
                  alignSelf: "center",
                  borderWidth: 2,
                  borderColor: "green",
                  marginTop: 5,
                  borderRadius: 5,
                }}
              ></View>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-around",
                  marginTop: 10,
                }}
              >
                <AppText fontSize={8} fontWeight={700}>
                  12:00
                </AppText>
                <AppText fontSize={8} fontWeight={700}>
                  12:00
                </AppText>
                <AppText fontSize={8} fontWeight={700}>
                  12:00
                </AppText>
                <AppText fontSize={8} fontWeight={700}>
                  12:00
                </AppText>
                <AppText fontSize={8} fontWeight={700}>
                  12:00
                </AppText>
                <AppText fontSize={8} fontWeight={700}>
                  12:00
                </AppText>
              </View>
            </View>
          </View>
        </View>
        <View
          style={{
            flex: 1,
            height: "100%",
            marginHorizontal: 10,
          }}
        >
          <View
            style={{
              height: "70%",
              backgroundColor: "#FEBF3F",
              borderRadius: 8,
            }}
          >
            <View
              style={{
                padding: 5,
                paddingTop: 15,
                flexDirection: "row",
                justifyContent: "space-between",
                paddingHorizontal: 35,
                borderTopRightRadius: 8,
                borderTopLeftRadius: 8,
              }}
            >
              <AppText fontSize={10} fontWeight={700}>
                ORDER N° 177
              </AppText>
              <View style={{ flexDirection: "row" }}>
                <View style={{ marginHorizontal: 5 }}>
                  <IconInvoice name="text-document" />
                </View>
                <AppText fontSize={10} fontWeight={700}>
                  Facture
                </AppText>
              </View>
            </View>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-around",
                marginTop: 10,
              }}
            >
              <View style={{ justifyContent: "flex-end" }}>
                <OrderPlacedImageSmall />
                <AppText style={{ marginTop: 5 }} fontSize={7} fontWeight={700}>
                  PLACEE
                </AppText>
              </View>
              <View style={{ justifyContent: "flex-end" }}>
                <OrderAcceptedImageSmall />
                <AppText style={{ marginTop: 5 }} fontSize={7} fontWeight={700}>
                  ACCEPTEE
                </AppText>
              </View>
              <View style={{ justifyContent: "flex-end" }}>
                <OrderConfirmedImageSmall />
                <AppText style={{ marginTop: 5 }} fontSize={7} fontWeight={700}>
                  EN COURS
                </AppText>
              </View>
              <View style={{ justifyContent: "flex-end" }}>
                <OrderReadyImageSmall />
                <AppText style={{ marginTop: 5 }} fontSize={7} fontWeight={700}>
                  PRETE
                </AppText>
              </View>
              <View style={{ justifyContent: "flex-end" }}>
                <OrderPickedImageSmall />
                <AppText style={{ marginTop: 5 }} fontSize={7} fontWeight={700}>
                  EN ROUTE
                </AppText>
              </View>
              <View style={{ justifyContent: "flex-end" }}>
                <OrderDeliveredImageSmall />
                <AppText style={{ marginTop: 5 }} fontSize={7} fontWeight={700}>
                  DELIVREE
                </AppText>
              </View>
            </View>

            <View>
              <View
                style={{
                  width: "90%",
                  height: 0,
                  alignSelf: "center",
                  borderWidth: 2,
                  borderColor: "green",
                  marginTop: 5,
                  borderRadius: 5,
                }}
              ></View>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-around",
                  marginTop: 10,
                }}
              >
                <AppText fontSize={8} fontWeight={700}>
                  12:00
                </AppText>
                <AppText fontSize={8} fontWeight={700}>
                  12:00
                </AppText>
                <AppText fontSize={8} fontWeight={700}>
                  12:00
                </AppText>
                <AppText fontSize={8} fontWeight={700}>
                  12:00
                </AppText>
                <AppText fontSize={8} fontWeight={700}>
                  12:00
                </AppText>
                <AppText fontSize={8} fontWeight={700}>
                  12:00
                </AppText>
              </View>
            </View>
          </View>
        </View>

        {/* <ImageBackground
          resizeMode="cover"
          style={{
            flex: 1,
            height: "100%",
          }}
          source={require("./../assets/onBoardingImages/onboarding01.png")}
        >
          <View
            style={{
              height: "10%",
              justifyContent: "flex-end",
              alignItems: "flex-end",
              paddingHorizontal: 10,
            }}
          >
            <Pressable onPress={() => doSkip()}>
              <AppText
                color="#ffffff"
                style={{ textDecorationLine: "underline" }}
              >
                Skip
              </AppText>
            </Pressable>
          </View>
          <View
            style={{
              height: "20%",
              justifyContent: "flex-start",
              alignItems: "center",
              paddingVertical: 10,
            }}
          >
            <AppText
              color="#ffff"
              fontSize={42}
              fontWeight={700}
              style={{ textAlign: "center" }}
            >
              Personaliser Votre pizza
            </AppText>
          </View>
          <View style={{ height: "50%" }}></View>
          <View style={{ height: "20%" }}>
            <View
              style={{
                alignItems: "center",
                width: "100%",
                height: "50%",
                justifyContent: "center",
              }}
            >
              <AppText
                fontSize={13}
                fontWeight={500}
                style={{ textAlign: "center", width: "80%" }}
              >
                Personaliser votre pizza avec nos ingrédiants frais et
                soigneusement sélectionnés.
              </AppText>
              <AppText
                fontSize={13}
                fontWeight={500}
                style={{
                  textAlign: "center",
                  width: "100%",
                }}
              >
                Et découvrez une expérience gustative exceptionnelle.
              </AppText>
            </View>
          </View>
        </ImageBackground>
        <ImageBackground
          resizeMode="cover"
          style={{
            flex: 1,
            height: "100%",
          }}
          source={require("./../assets/onBoardingImages/onboarding02.png")}
        >
          <View
            style={{
              height: "10%",
              justifyContent: "flex-end",
              alignItems: "flex-end",
              paddingHorizontal: 10,
            }}
          >
            <Pressable onPress={() => doSkip()}>
              <AppText
                color="#ffffff"
                style={{ textDecorationLine: "underline" }}
              >
                Skip
              </AppText>
            </Pressable>
          </View>
          <View
            style={{
              height: "20%",
              justifyContent: "flex-start",
              alignItems: "center",
              paddingVertical: 10,
            }}
          >
            <AppText
              color="#ffff"
              fontSize={42}
              fontWeight={700}
              style={{ textAlign: "center" }}
            >
              Payer via l'application
            </AppText>
          </View>
          <View style={{ height: "50%" }}></View>
          <View style={{ height: "20%" }}>
            <View
              style={{ alignItems: "center", width: "100%", height: "50%" }}
            >
              <AppText
                fontSize={14}
                fontWeight={500}
                style={{ textAlign: "center", width: "90%", marginBottom: 5 }}
              >
                Utilisez notre fonctionnalité d'achat {"<<In-App>>"}.
              </AppText>
              <AppText
                fontSize={14}
                fontWeight={500}
                style={{
                  textAlign: "center",
                  width: "100%",
                  marginBottom: 5,
                }}
              >
                Simplifiez vos paiements et profitez d'une intégration
              </AppText>
              <AppText
                fontSize={14}
                fontWeight={500}
                style={{
                  textAlign: "center",
                  width: "100%",
                  marginBottom: 5,
                }}
              >
                fluide et de transactions sécurisées
              </AppText>
            </View>
          </View>
        </ImageBackground>
        <ImageBackground
          resizeMode="cover"
          style={{
            flex: 1,
            height: "100%",
          }}
          source={require("./../assets/onBoardingImages/onboarding03.png")}
        >
          <View
            style={{
              height: "10%",
              justifyContent: "flex-end",
              alignItems: "flex-end",
              paddingHorizontal: 10,
            }}
          >
            <Pressable onPress={() => doSkip()}>
              <AppText
                color="#ffffff"
                style={{ textDecorationLine: "underline" }}
              >
                Skip
              </AppText>
            </Pressable>
          </View>
          <View
            style={{
              height: "20%",
              justifyContent: "flex-start",
              alignItems: "center",
              paddingVertical: 10,
            }}
          >
            <AppText
              color="#ffff"
              fontSize={42}
              fontWeight={700}
              style={{ textAlign: "center" }}
            >
              Livraison Ultra-rapide
            </AppText>
          </View>
          <View style={{ height: "50%" }}></View>
          <View style={{ height: "20%" }}>
            <View
              style={{ alignItems: "center", width: "100%", height: "50%" }}
            >
              <AppText
                fontSize={14}
                fontWeight={500}
                style={{ textAlign: "center", width: "90%", marginBottom: 5 }}
              >
                Utilisez notre fonctionnalité d'achat {"<<In-App>>"}.
              </AppText>
              <AppText
                fontSize={14}
                fontWeight={500}
                style={{
                  textAlign: "center",
                  width: "100%",
                  marginBottom: 5,
                }}
              >
                Simplifiez vos paiements et profitez d'une intégration
              </AppText>
              <AppText
                fontSize={14}
                fontWeight={500}
                style={{
                  textAlign: "center",
                  width: "100%",
                  marginBottom: 5,
                }}
              >
                fluide et de transactions sécurisées
              </AppText>
            </View>
          </View>
        </ImageBackground>
        <ImageBackground
          resizeMode="cover"
          style={{
            flex: 1,
            height: "100%",
          }}
          source={require("./../assets/onBoardingImages/onboarding04.png")}
        >
          <View
            style={{
              height: "8%",
              justifyContent: "flex-end",
              alignItems: "flex-end",
              paddingHorizontal: 10,
            }}
          >
            <Pressable onPress={() => doSkip()}>
              <AppText
                color="#ffffff"
                style={{ textDecorationLine: "underline" }}
              >
                démarrer
              </AppText>
            </Pressable>
          </View>
          <View
            style={{
              height: "20%",
              justifyContent: "flex-start",
              alignItems: "center",
            }}
          >
            <AppText
              color="#ffff"
              fontSize={42}
              fontWeight={700}
              style={{ textAlign: "center" }}
            >
              Collectez votre pizza sur place
            </AppText>
          </View>
          <View style={{ height: "50%" }}></View>
          <View style={{ height: "20%" }}>
            <View
              style={{ alignItems: "center", width: "100%", height: "50%" }}
            >
              <AppText
                fontSize={14}
                fontWeight={500}
                style={{ textAlign: "center", width: "90%", marginBottom: 5 }}
              >
                Commandez en ligne , récupérez votre pizza
              </AppText>
              <AppText
                fontSize={14}
                fontWeight={500}
                style={{
                  textAlign: "center",
                  width: "100%",
                  marginBottom: 5,
                }}
              >
                et régalez-vous avec une qualité exceptionnelle,
              </AppText>
              <AppText
                fontSize={14}
                fontWeight={500}
                style={{
                  textAlign: "center",
                  width: "100%",
                  marginBottom: 5,
                }}
              >
                le tout sans perdre de temps
              </AppText>
            </View>
          </View>
        </ImageBackground> */}
      </Swiper>
    </View>
  );
};

const styles = StyleSheet.create({});

export default SwipperTrack;
