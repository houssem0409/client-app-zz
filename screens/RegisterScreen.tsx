import { NavigationContext } from "@react-navigation/native";
import { Formik } from "formik";
import React, { useEffect, useState } from "react";
import {
  View,
  StyleSheet,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  Pressable,
  Modal,
} from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import AppButton from "../components/Buttons/AppButton";
import AppText from "../components/Buttons/AppText";
import AppTextInput from "../components/Buttons/AppTextInput";
import ProfileForm from "../components/Profile/ProfileForm";
import { themeColors } from "../utils/Theme/Colors";
import { infoProfileValidationSchema } from "../utils/Validation";
import Icon from "react-native-vector-icons/AntDesign";
import { TextInput } from "react-native-gesture-handler";
import getFromSecureStorage from "../utils/secure-storage/getFromSecureStorage";
import AddAddress from "../components/AddAddress";
import ModalAddAddress from "../components/modals/ModalAddAddress";
import {
  addInfoProfile,
  deleteAddress,
  getAddresses,
  updateAddress,
} from "../services/User.service";
const data = [{ address: "dfgtgtdgtdg", selcted: true }];
function RegisterScreen() {
  const [listAddresses, setListAddresses] = useState([]);
  const navigation: any = React.useContext(NavigationContext);
  const [phone, setPhone] = useState("");
  const [modalHiden, setModalHiden] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showError , setShowError] = useState(false)
  const [showDeleteSuccess, setShowDeleteSuccess] = useState(false);
  const [showDeleteError , setShowDeleteError] = useState(false)

  const getPhoneNumber = async () => {
    const data = await getFromSecureStorage("phoneNumber");
    const token = await getFromSecureStorage("token");
    if (data) {
      if (typeof parseInt(data) == "number") setPhone(data);
    } else {
      setPhone("");
    }
  };

  const getListAddress = async () => {
    const data = await getFromSecureStorage("phoneNumber");
    getAddresses(data).then((response) => {
      if (response.success) {
        setListAddresses(response.content.addresses);
      }
    });
  };
  const doDeleteAddress = async (id: any) => {
    const phone = await getFromSecureStorage("phoneNumber");
    deleteAddress(id, phone).then((response) => {
      if (response.success) {
        setShowDeleteSuccess(true)
        setListAddresses(response.content.address);
      }
    });
  };

  const doUpdateStatusAddress = async (id) => {
    const phone = await getFromSecureStorage("phoneNumber");

    updateAddress(id, { phoneNumber: phone }).then((response) => {
      if (response.success) {
        setListAddresses(response.content.address);
      }
    });
  };
  const successMessage = (message : any) => {
    return (
      <View
        style={{
          position: "absolute",
          height: "5%",
          width: "90%",
          backgroundColor: themeColors.secondaryColor,
          borderRadius: 20,
          alignItems: "center",
          justifyContent: "center",
          alignSelf: "center",
          marginTop : "22%"
        }}
      >
        <AppText fontSize={12} fontWeight={700}>
          {message}
        </AppText>
      </View>
    );
  };
  const errorMessage = () => {
    return (
      <View
        style={{
          position: "absolute",
          height: "5%",
          width: "90%",
          backgroundColor: themeColors.secondaryColor,
          borderRadius: 20,
          alignItems: "center",
          justifyContent: "center",
          alignSelf: "center",
          marginTop : 10
        }}
      >
        <AppText fontSize={12} fontWeight={700}>
          unable to add address
        </AppText>
      </View>
    );
  };
  const doAddProfileInfo = (data: any) => {
    addInfoProfile(data).then((response) => {
      console.log(response.success)
      if (response.success) {
        setShowSuccess(true);
      }
    });
  };

  useEffect(() => {
    getPhoneNumber();
    getListAddress();
  }, [setListAddresses]);
  return (
    <View style={{ flex: 1 }}>
      <View testID="Register-screen-container-test-id" style={styles.container}>
        <View style={styles.header}>
          <View>
            <Image
              style={styles.Logo}
              source={require("./../assets/PizzaFactoryLogo.png")}
            />
          </View>
          <Pressable
            style={styles.textview}
            onPress={() => navigation.navigate("DrawerNavigation")}
          >
            <Text style={styles.text}>Passer</Text>
          </Pressable>
        </View>
        {showSuccess && successMessage("Profile Infos Added successfuly")}
        {showDeleteSuccess && successMessage("address deleted successfuly")}
        
        <View style={styles.boddy}>

          <View style={styles.formwrapper}>
            <AppText fontSize={18} fontWeight={700} style={styles.textTitle}>
              Votre Profile
            </AppText>
    
            <Formik
              validationSchema={infoProfileValidationSchema}
              validateOnMount
              initialValues={{
                fullName: "",
                email: "",
              }}
              onSubmit={async (values) => {console.log(values)
              
                const phone = await getFromSecureStorage("phoneNumber");
                doAddProfileInfo({
                  phoneNumber: phone,
                  FullName: values.fullName,
                  Email: values.email,
                });
              }}
              
            >
              {({
                handleChange,
                handleBlur,
                handleSubmit,
                values,
                errors,
                touched,
              }) => (
                <KeyboardAwareScrollView>
                  <View style={styles.viewform}>
                    <View style={{ height: "80%", paddingBottom: 10 }}>
                      <ScrollView showsVerticalScrollIndicator={false}>
                        <AppTextInput
                          testID="input-fullname-test-id"
                          textAlignVertical="center"
                          placeholder="Nom et Prénom"
                          inputStyle={styles.textinput}
                          onChangeText={handleChange("fullName")}
                          onBlur={() => handleBlur("fullName")}
                          value={values.fullName}
                        />
                        {errors.fullName && touched.fullName && (
                          <Text
                            testID="text-error-name-id"
                            style={{
                              fontSize: 10,
                              color: "red",
                              alignSelf: "center",
                              width: "70%",
                            }}
                          >
                            {errors.fullName}
                          </Text>
                        )}

                        <AppTextInput
                          testID="email-test-id"
                          textAlignVertical="center"
                          placeholder="Email"
                          inputStyle={styles.textinput}
                          onChangeText={handleChange("email")}
                          onBlur={() => handleBlur("email")}
                          value={values.email}
                        />
                        {errors.email && touched.email && (
                          <Text
                            testID="text-error-email-id"
                            style={{
                              fontSize: 10,
                              color: "red",
                              alignSelf: "center",
                              width: "70%",
                            }}
                          >
                            {errors.email}
                          </Text>
                        )}

                        <TextInput
                          editable={false}
                          testID="phone-test-id"
                          textAlignVertical="center"
                          style={styles.textinput}
                          placeholder="9800000"
                          value={phone}
                        />
                        {listAddresses.length > 0 ? (
                          listAddresses
                            ?.filter((addrs) => addrs.isSelected == true)
                            .map((addrs, index) => (
                              <View
                                style={[
                                  addrs.isSelected
                                    ? { borderColor: "#159B7B" }
                                    : { borderColor: "#A5A5A5" },
                                  styles.textinputAddress,
                                ]}
                              >
                                <View
                                  style={{
                                    flexDirection: "row",
                                    justifyContent: "space-between",
                                  }}
                                >
                                  {addrs.isSelected ? (
                                    <Text
                                      style={{ fontSize: 10, color: "#159B7B" }}
                                    >
                                      Default address
                                    </Text>
                                  ) : (
                                    <Text
                                      style={{ fontSize: 10, color: "#159B7B" }}
                                    ></Text>
                                  )}
                                  <Pressable
                                    onPress={() => doDeleteAddress(addrs.id)}
                                  >
                                    <Text style={{ alignSelf: "flex-end" }}>
                                      X
                                    </Text>
                                  </Pressable>
                                </View>

                                <TextInput
                                  editable={false}
                                  textAlignVertical="top"
                                  placeholder="Address"
                                  style={{
                                    color: "black",
                                    fontSize: 14,
                                    lineHeight: 24,
                                  }}
                                  value={addrs.name.substring(0, 40)}
                                />
                              </View>
                            ))
                        ) : (
                          <></>
                        )}
                        {listAddresses.length > 0 ? (
                          listAddresses
                            ?.filter((addrs) => addrs.isSelected == false)
                            .map((addrs, index) => (
                              <Pressable
                                onPress={() => doUpdateStatusAddress(addrs.id)}
                                style={[
                                  addrs.isSelected
                                    ? { borderColor: "#159B7B" }
                                    : { borderColor: "#A5A5A5" },
                                  styles.textinputAddress,
                                ]}
                              >
                                <View
                                  style={{
                                    flexDirection: "row",
                                    justifyContent: "space-between",
                                  }}
                                >
                                  {addrs.isSelected ? (
                                    <Text
                                      style={{ fontSize: 10, color: "#159B7B" }}
                                    >
                                      Default address
                                    </Text>
                                  ) : (
                                    <Text
                                      style={{ fontSize: 10, color: "#159B7B" }}
                                    ></Text>
                                  )}
                                  <Pressable
                                    onPress={() => doDeleteAddress(addrs.id)}
                                  >
                                    <Text style={{ alignSelf: "flex-end" }}>
                                      X
                                    </Text>
                                  </Pressable>
                                </View>

                                <TextInput
                                  editable={false}
                                  textAlignVertical="top"
                                  placeholder="Address"
                                  style={{
                                    color: "black",
                                    fontSize: 14,
                                    lineHeight: 24,
                                  }}
                                  value={addrs.name.substring(0, 40)}
                                />
                              </Pressable>
                            ))
                        ) : (
                          <></>
                        )}

                        <TouchableOpacity
                          style={styles.adressecontainer}
                          onPress={() => setModalHiden(true)}
                        >
                          <AppText
                            fontSize={20}
                            fontWeight={700}
                            style={styles.submitadresse}
                          >
                            Add address
                          </AppText>
                          <Icon name="home" size={20} color="#887700" />
                        </TouchableOpacity>
                      </ScrollView>
                    </View>

                    <View
                      style={{ height: "20%", width: "100%", marginTop: "10%" }}
                    >
                      <AppButton
                        testID="submit-button-test-id"
                        onPress={() => handleSubmit()}
                        title={"Sauvegarder"}
                        color={themeColors.primaryColor}
                        textColor={themeColors.whiteColor}
                        fontSize={20}
                        fontWeigth="700"
                        style={styles.sauvegardecontainer}
                        width="49%"
                      />
                    </View>
                  </View>
                </KeyboardAwareScrollView>
              )}
            </Formik>
          </View>
        </View>
      </View>
      <View>
        <Modal
          visible={modalHiden}
          transparent={true}
          animationType="fade"
          testID="ModalPicker"
        >
          <ModalAddAddress
            setModelHiddenAddress={setModalHiden}
            setListAddresses={setListAddresses}
            listAddresses={listAddresses}
          />
        </Modal>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: "100%",
    width: "100%",
    backgroundColor: "#fff",
  },
  header: {
    height: "20%",
    width: "100%",
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  boddy: {
    height: "80%",
    width: "100%",
  },
  Logo: {
    justifyContent: "center",
    alignSelf: "center",
    height: 80,
    width: 80,
    resizeMode: "contain",
    marginTop: 25,
    marginLeft: 10,
  },
  textview: {
    display: "flex",
    justifyContent: "flex-start",
    alignSelf: "center",
    marginRight: 15,
  },
  text: {
    fontSize: 14,
    alignSelf: "flex-end",
  },
  containerScreen: {
    flex: 1,
    backgroundColor: "#fff",
    height: "95%",
  },

  formwrapper: {
    height: "100%",
    width: "100%",
  },
  textinput: {
    height: 40,
    width: "75%",
    borderStyle: "solid",
    borderRadius: 5,
    borderWidth: 2,
    alignSelf: "center",
    marginTop: 10,
    padding: 5,
    borderColor: "#A5A5A5",
  },
  submitadresse: {
    fontSize: 20,
    fontWeight: "700",
    lineHeight: 24,
    fontStyle: "normal",
    textAlign: "center",
  },
  adressecontainer: {
    display: "flex",
    flexDirection: "row",
    height: 40,
    marginTop: 10,
    width: "75%",
    borderStyle: "solid",
    borderRadius: 5,
    alignSelf: "center",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 5,
    backgroundColor: themeColors.secondaryColor,
  },
  viewform: {
    display: "flex",
    height: 480,
  },
  sauvegardecontainer: {
    height: "50%",
    width: "75%",
    borderStyle: "solid",
    borderWidth: 2,
    borderRadius: 5,
    padding: 5,
    justifyContent: "center",
    alignSelf: "center",
    alignItems: "center",
    backgroundColor: themeColors.primaryRedColor,
    borderColor: themeColors.primaryRedColor,
  },
  submitsauvgarde: {
    fontSize: 20,
    fontStyle: "normal",
    lineHeight: 24,
    fontWeight: "700",
  },
  textTitle: {
    width: "70%",
    marginBottom: 20,
    justifyContent: "center",
    alignSelf: "center",
    fontSize: 18,
    lineHeight: 18,
  },
  textinputAddress: {
    height: 80,
    width: "75%",
    borderStyle: "solid",
    borderRadius: 5,
    borderWidth: 2,
    alignSelf: "center",
    marginTop: 10,
    padding: 5,
    fontSize: 14,
    paddingLeft: 5,
  },
});

export default RegisterScreen;
