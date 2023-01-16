import React, { useState } from "react";
import {
  View,
  StyleSheet,
  Text,
  Image,
  Pressable,
  Modal,
  TouchableOpacity,
} from "react-native";
import { NavigationContext } from "@react-navigation/native";
import Icon from "react-native-vector-icons/AntDesign";
import IconSend from "react-native-vector-icons/Ionicons";

import IconLocation from "react-native-vector-icons/Entypo";
import { ScrollView, TextInput } from "react-native-gesture-handler";
import ModalFavorite from "../components/modals/ModalFavorite";
import ModalPosition from "../components/modals/ModalPosition";
import { themeColors } from "../utils/Theme/Colors";

function ChatScreen({ navigation }: any) {
  const [modalPositionHidden, setModalPositionHidden] = useState(false);
  // const navigation : any = React.useContext(NavigationContext);

  return (
    <View style={{ flex: 1 }}>
      <View style={styles.container}>
        <View
          style={{
            height: "10%",
            justifyContent: "center",
          }}
        >
          <Pressable
            style={{
              height: "100%",
              width: "100%",
              justifyContent: "flex-end",
              marginLeft: 10,
            }}
            onPress={() => navigation.goBack()}
          >
            <Icon name="left" size={20} color="black" />
          </Pressable>
        </View>
        <View
          style={{
            height: "10%",
            width: "90%",
            backgroundColor: themeColors.secondaryColor,
            justifyContent: "space-between",
            flexDirection: "row",
            alignSelf: "center",
            marginTop: 10,
            borderRadius: 6,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              width: "50%",
              justifyContent: "space-evenly",
              alignItems: "center",
            }}
          >
            <View
              style={{
                height: 40,
                width: 40,
                borderRadius: 22,
                borderWidth: 2,
                borderColor: themeColors.primaryColor,
                backgroundColor: "white",
              }}
            ></View>
            <View>
              <Text>PizzaRunner-1</Text>
              <Text>98 00 00 00</Text>
            </View>
          </View>
          <Pressable
            style={{
              width: "50%",
              alignItems: "flex-end",
              justifyContent: "center",
              paddingRight: 10,
            }}
            onPress={() => setModalPositionHidden(true)}
          >
            <IconLocation name="location-pin" size={36} />
          </Pressable>
        </View>

        <ScrollView style={styles.messagesView}>
          <View style={styles.messageSenderView}>
            <Text>hello Sir , where are you now ? are available plz</Text>
          </View>
          <View style={styles.messageReciverView}>
            <Text>hello Sir , where are you now ? are available plz</Text>
          </View>
          <View style={styles.messageSenderView}>
            <Text>hello Sir , where are you now ? are available plz</Text>
          </View>
          <View style={styles.messageReciverView}>
            <Text>hello Sir , where are you now ? are available plz</Text>
          </View>
          <View style={styles.messageSenderView}>
            <Text>hello Sir , where are you now ? are available plz</Text>
          </View>
          <View style={styles.messageReciverView}>
            <Text>hello Sir , where are you now ? are available plz</Text>
          </View>
        </ScrollView>
        <View
          style={{
            height: 0,
            width: "100%",
            borderWidth: 0.5,
            borderColor: "black",
          }}
        ></View>
        <View
          style={{
            height: "10%",
            width: "100%",
          }}
        >
          <View style={{ height: "100%", width: "100%", flexDirection: "row" }}>
            <View style={{ height: "100%", width: "70%" }}>
              <TextInput />
            </View>
            <View
              style={{
                height: "100%",
                width: "30%",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <IconSend name="send" size={22} />
            </View>
          </View>
        </View>
      </View>
      <View>
        <Modal
          visible={modalPositionHidden}
          transparent={true}
          animationType="fade"
          testID="ModalPicker"
        >
          <TouchableOpacity
            testID="ModalbackgroundTouch"
            style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
          >
            <ModalPosition
              setModelHiddenAddress={setModalPositionHidden}
              modelHiddenAddress={modalPositionHidden}
            />
          </TouchableOpacity>
        </Modal>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: "100%",
    backgroundColor: "#fff",
  },
  header: {
    height: "20%",
    display: "flex",
    flexDirection: "row",
  },
  boddy: {
    height: "75%",
    width: "100%",
  },
  messagesView: {
    height: "65%",
    width: "90%",
    alignSelf: "center",
    padding: 20,
  },
  messageSenderView: {
    width: "50%",
    backgroundColor: "#e2e2e2",
    padding: 8,
    borderRadius: 6,
  },
  messageReciverView: {
    width: "50%",
    backgroundColor: themeColors.primaryColor,
    padding: 8,
    borderRadius: 6,
    alignSelf: "flex-end",
    marginTop: 20,
  },
});

export default ChatScreen;
