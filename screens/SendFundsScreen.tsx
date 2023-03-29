import React from "react";

import { ScrollView, StyleSheet, TextInput, View } from "react-native";

import { Formik, FormikValues } from "formik";

import { getInjectedStore } from "../store/storeInterceptor";

import CustomHeader from "../components/headers/CustomHeader";
import Screen from "../components/Buttons/Screen";
import IconCard from "../components/cards/iconCard/IconCard";

import PopUp from "../components/pop-up/PopUp";
import ConfirmSendFundsPopUp from "../components/pop-up/pop-up-content/ConfirmSendFundsPopUp";

import PublicKeyQrCodeScanner from "../components/qr-code-scanner/PublicKeyQrCodeScanner";

import ContactList from "../components/contacts/ContactList";

import sendFunds from "../services/wallet-steps/send-funds";

import sendFundsValidationSchema from "../utils/Validation/sendFundsValidationSchema";

import ContactsDataTypes from "../utils/interfaces/ContactsDataTypes";
import { themeColors } from "../utils/Theme/Colors";
import AppText from "../components/Buttons/AppText";
import AppButton from "../components/Buttons/AppButton";
import { NavigationContext } from "@react-navigation/native";
import { useSelector } from "react-redux";
import AppTextInputSpecial from "../components/Buttons/AppTextInputSpecial";
import { WINDOW_HEIGHT } from "@gorhom/bottom-sheet";

type SendFundsScreenProps = {
  editable: boolean;
  moneyToSend: string;
};

function SendFundsScreen({
  editable = true,
  moneyToSend = "742",
}: SendFundsScreenProps): React.ReactElement {
  const navigation = React.useContext(NavigationContext);

  const [contactEditName, setContactEditName] = React.useState<boolean>(false);

  const [showQrScanner, setShowQrScanner] = React.useState<boolean>(false);

  const [showConfirmPopUp, setShowConfirmPopUp] =
    React.useState<boolean>(false);

  const contactsFromSelector: ContactsDataTypes[] = useSelector(
    (state: Storage) => state?.entities?.zzContacts?.contacts
  );

  function handleScanQrIconPress() {
    setShowQrScanner(true);
  }

  function showConfirmPopUP() {
    setShowConfirmPopUp(true);
  }
  function hideConfirmPopUp() {
    setShowConfirmPopUp(false);
  }

  function handleClearRecieverCode(handleChange) {
    handleChange("storeAddress")("");
    setContactEditName(false);
    handleChange("contactName")("");
  }

  function handleAddContact(values: FormikValues, handleChange: Function) {
    setContactEditName((oldData) => !oldData);
    if (contactEditName) {
      getInjectedStore().dispatch({
        type: "zzContacts/addContact",
        payload: {
          name: values.contactName,
          publicKey: values.storeAddress,
        },
      });
      handleChange("contactName")("");
    }
  }

  React.useEffect(() => {
    return () => {};
  }, []);
  const AddContact = "Add Contact";

  return (
    <View style={{ backgroundColor: themeColors.whiteColor, flex: 1 }}>
      <CustomHeader title="Envoyez de l'argent" />
      <Screen>
        <Formik
          validationSchema={sendFundsValidationSchema()}
          initialValues={{
            storeAddress: "",
            fundsToTransfer: !editable ? moneyToSend.toString() : "",
            contactName: "",
            note: "",
          }}
          onSubmit={() => {
            showConfirmPopUP();
          }}
        >
          {({ handleSubmit, handleChange, errors, values, isValid }) => {
            return (
              <>
                {showQrScanner && (
                  // <View></View>
                  <PublicKeyQrCodeScanner
                    setShowQrScanner={setShowQrScanner}
                    setPublicKey={handleChange("storeAddress")}
                  />
                )}

                {showConfirmPopUp && isValid && (
                  <PopUp
                    iconProps={{
                      iconName: "alert",
                      iconColor: themeColors.primaryColor,
                    }}
                    // buttonProps={{
                    //   twoButtons: {
                    //     leftButton: {
                    //       title: "Refuser",
                    //       onPress: hideConfirmPopUp,
                    //       color: themeColors.yellowGold,
                    //       style: {
                    //         backgroundColor: "#F0F0F0",
                    //         borderRadius : 4,
                    //         width : "20%",
                    //       },
                    //       textColor: themeColors.TextColor,

                    //     },
                    //     rightButton: {
                    //       title: "Accepter",
                    //       onPress: () => {
                    //         sendFunds({
                    //           note: values.note,
                    //           navigation,
                    //           receiverPublicKey: values.storeAddress,
                    //           amount: parseFloat(values.fundsToTransfer),
                    //         });
                    //       },
                    //       style: {
                    //         backgroundColor: themeColors.yellowGold,
                    //         borderRadius : 4

                    //       },
                    //       color: themeColors.primaryColor,
                    //       textColor: themeColors.TextColor,
                    //     },
                    //   },
                    // }}
                    visible={true}
                    onClosePress={hideConfirmPopUp}
                    title="Attention !"
                  >
                    <ConfirmSendFundsPopUp
                      contactsFromSelector={contactsFromSelector}
                      hideConfirmPopUp={hideConfirmPopUp}
                      handleChange={handleChange("note")}
                      values={values}
                      recieverName={
                        contactsFromSelector?.find(
                          (c) =>
                            c?.publicKey?.toString() ===
                            values?.storeAddress?.toString()
                        )?.name ?? ""
                      }
                    />
                  </PopUp>
                )}

                <ScrollView
                  showsHorizontalScrollIndicator={false}
                  showsVerticalScrollIndicator={false}
                >
                  <View style={styles.formContainerPartOne}>
                    <View testID="input-container">
                      {editable ? (
                        <>
                          <AppText
                            fontSize={18}
                            fontWeight={700}
                            style={{ textAlign: "center" }}
                            color={themeColors.primaryColor}
                          >
                            {contactsFromSelector?.find(
                              (c) =>
                                c?.publicKey?.toString() ===
                                values?.storeAddress?.toString()
                            )?.name ?? ""}
                          </AppText>
                          <View style={styles.textInputContainer}>
                            <TextInput
                              placeholder="0.0"
                              style={[
                                styles.textInputStyle,
                                {
                                  color: themeColors.TextColor,
                                  textAlign: "right",
                                },
                              ]}
                              keyboardAppearance="default"
                              keyboardType="number-pad"
                              value={values?.fundsToTransfer}
                              onChangeText={handleChange("fundsToTransfer")}
                              placeholderTextColor="#928F92"
                            />

                            <AppText
                              fontWeight={700}
                              fontSize={20}
                              color={
                                values?.fundsToTransfer?.length
                                  ? themeColors.TextColor
                                  : "#928F92"
                              }
                            >
                              {" DT"}
                            </AppText>
                          </View>
                          {errors.fundsToTransfer && (
                            <AppText
                              testID="error-message-test-id"
                              style={styles.errorInputMoney}
                              color={themeColors.cancelOrder}
                              fontSize={12}
                            >
                              {errors?.fundsToTransfer?.toString()}
                            </AppText>
                          )}
                        </>
                      ) : (
                        <View
                          style={styles.moneyToSendContainer}
                          testID="money-to-send-container"
                        >
                          <AppText fontWeight={700} fontSize={42}>
                            {moneyToSend.toString()}
                          </AppText>
                          <AppText fontWeight={700} fontSize={20}>
                            {" DT"}
                          </AppText>
                        </View>
                      )}

                      <AppText style={styles.recieverTextStyle} fontSize={16}>
                        Code du récepteur
                      </AppText>

                      <View style={styles.codeInputContainer}>
                        <AppTextInputSpecial
                          placeholder="Code du récepteur"
                          value={values?.storeAddress}
                          onChangeText={handleChange("storeAddress")}
                          style={[
                            {
                              paddingRight: 50,
                            },
                            values.storeAddress &&
                              values.storeAddress.length &&
                              !contactsFromSelector?.find(
                                (c) =>
                                  c?.publicKey?.toString() ===
                                  values?.storeAddress?.toString()
                              ) && {
                                borderBottomRightRadius: 0,
                              },
                            values.storeAddress && values.storeAddress.length
                              ? {
                                  borderColor: themeColors.TextColor,
                                  borderWidth: 1,
                                }
                              : {
                                  borderColor: themeColors.grayBorderInput,
                                  borderWidth: 1,
                                },
                          ]}
                          iconDetails={{
                            iconName:
                              values.storeAddress && values.storeAddress.length
                                ? "close"
                                : "scan",
                            onIconPress: () => {
                              if (
                                values.storeAddress &&
                                values.storeAddress.length
                              ) {
                                handleClearRecieverCode(handleChange);
                              } else {
                                handleScanQrIconPress();
                              }
                            },
                          }}
                        />
                        {values.storeAddress &&
                          values.storeAddress.length &&
                          !contactsFromSelector?.find(
                            (c) =>
                              c?.publicKey?.toString() ===
                              values?.storeAddress?.toString()
                          ) && (
                            <View
                              style={[
                                styles.addContactContainer,
                                {
                                  backgroundColor: themeColors.grayCancelBgBtn,
                                },
                              ]}
                            >
                              <View style={styles.addContactTextContainer}>
                                {contactEditName ? (
                                  <TextInput
                                    autoFocus={true}
                                    placeholder={
                                      contactEditName
                                        ? "Nom du contact"
                                        : "Ajouter un contact"
                                    }
                                    keyboardAppearance="default"
                                    value={values?.contactName}
                                    onChangeText={handleChange("contactName")}
                                    placeholderTextColor={
                                      contactEditName
                                        ? "#928F92"
                                        : themeColors.whiteColor
                                    }
                                    editable={contactEditName}
                                    style={[
                                      styles.addContactTextInput,
                                      {
                                        color: themeColors.TextColor,
                                      },
                                    ]}
                                  />
                                ) : (
                                  <AppText style={styles.addContactTextStyle}>
                                    {values.contactName
                                      ? values.contactName
                                      : AddContact}
                                  </AppText>
                                )}

                                <View>
                                  <IconCard
                                    size={22}
                                    iconName={
                                      contactEditName ? "checkmark" : "add"
                                    }
                                    onPress={() =>
                                      handleAddContact(values, handleChange)
                                    }
                                  />
                                </View>
                              </View>
                            </View>
                          )}
                        {errors.storeAddress && (
                          <AppText
                            testID="error-message-test-id"
                            style={styles.errorInput}
                            color={themeColors.cancelOrder}
                            fontSize={12}
                          >
                            {errors?.storeAddress?.toString()}
                          </AppText>
                        )}
                      </View>
                    </View>

                    <View style={styles.recentScannedTextStyle}>
                      <AppText fontSize={16}>Mes Contacts</AppText>
                    </View>
                    <ContactList />
                  </View>
                </ScrollView>
                <View style={styles.buttonContainer}>
                  <AppButton
                    withShadow={true}
                    style={styles.button}
                    title="Transférer"
                    textColor={themeColors.whiteColor}
                    onPress={handleSubmit}
                  />
                </View>
              </>
            );
          }}
        </Formik>
      </Screen>
    </View>
    // <View></View>
  );
}

const styles = StyleSheet.create({
  formContainerPartOne: {
    flex: 2,
    flexBasis: "80%",
    width: "100%",
  },
  textInputContainer: {
    flexDirection: "row",
    justifyContent: "center",
    paddingHorizontal: 40,
    alignSelf: "center",
  },
  textInputStyle: {
    fontSize: 42,
  },
  moneyToSendContainer: {
    flexDirection: "row",
    justifyContent: "center",
  },
  recieverTextStyle: {
    marginTop: 20,
  },
  codeInputContainer: {
    marginTop: 10,
  },
  recentScannedTextStyle: {
    marginTop: 15,
  },
  submitButtonStyle: {
    marginBottom: 20,
    marginTop: 10,
  },
  errorInput: {
    textAlign: "left",
    marginTop: 7,
    marginLeft: 10,
  },
  errorInputMoney: {
    textAlign: "center",
    marginTop: 7,
  },
  buttonContainer: {
    height: "12%",
  },
  addContactContainer: {
    paddingVertical: 7,
    borderBottomRightRadius: 16,
    borderBottomLeftRadius: 16,
    alignSelf: "flex-end",
    paddingHorizontal: 7,
    width: "85%",
    top: 1,
  },
  addContactTextContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingRight: 2,
  },
  addContactTextInput: {
    width: "90%",
    marginLeft: 5,
  },
  addContactTextStyle: {
    marginLeft: 5,
  },
  button: {
    justifyContent: "center",
    backgroundColor: themeColors.btnGreen,
    height: WINDOW_HEIGHT * 0.08,
    width: "95%",
    alignSelf: "center",
    borderStyle: "solid",
    borderRadius: 5,
    color: "black",
    alignItems: "center",
  },
});

export default SendFundsScreen;
