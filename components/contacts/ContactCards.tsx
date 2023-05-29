import React from "react";

import { Pressable, StyleSheet, TextInput, View } from "react-native";


import IconCard from "../cards/iconCard/IconCard";



import { useFormikContext } from "formik";

import { getInjectedStore } from "../../store/storeInterceptor";

import PopUp from "../pop-up/PopUp";

import ContactsDataTypes  from "../../utils/interfaces/ContactsDataTypes";

import { useTranslation } from "react-i18next";
import { themeColors } from "../../utils/Theme/Colors";
import AppText from "../Buttons/AppText";

type ContactCardsProps = {
  singleContactData: ContactsDataTypes;
  onSelect: (arg: string) => void;
  selected: string;
};

const ContactCards = ({
  singleContactData,
  onSelect,
  selected,
}: ContactCardsProps): JSX.Element => {


  const [editContactFromStore, setEditContactFromStore] =
    React.useState<boolean>(false);

  const [contactName, setContactName] = React.useState<string>();

  const { handleChange, values }: any = useFormikContext();

  const [deletePopShown, setDeletePopShown] = React.useState<boolean>(false);

  const showDeletePopUp = (): void => {
    setDeletePopShown(true);
  };

  const hideDeletePopUp = (): void => {
    setDeletePopShown(false);
  };

  const deleteContact = (): void => {
    hideDeletePopUp();
    const payload: ContactsDataTypes = {
      name: contactName,
      publicKey: singleContactData.publicKey,
    };
    getInjectedStore().dispatch({
      type: "zzContacts/deleteContact",
      payload,
    });
  };

  const handleChangeContactName = (e: string): void => {
    setContactName(e);
  };

  const editContact = (): void => {
    setEditContactFromStore((oldData) => !oldData);

    onSelect(singleContactData.publicKey);
    if (!editContactFromStore) {
      return;
    }

    getInjectedStore().dispatch({
      type: "zzContacts/editContact",
      payload: {
        name: contactName,
        publicKey: singleContactData.publicKey,
      },
    });
    onSelect(null);
  };

  const handleContactSelected = (): void => {
    handleChange("storeAddress")(singleContactData?.publicKey);
  };

  return (
    <>
      {deletePopShown && (
        <PopUp
          iconProps={{
            iconName: "file-tray-stacked",
            iconColor: themeColors.primaryColor,
          }}
          buttonProps={{
            twoButtons: {
              leftButton: {
                title: "Non",
                onPress: hideDeletePopUp,
                color: themeColors.secondaryColor,
                style: {
                  borderColor: themeColors.TextColor,
                  borderWidth: 1.5,
                },
                textColor: themeColors.thirdBorderGreen,
              },
              rightButton: {
                title: "Oui",
                onPress: deleteContact,
                color: themeColors.primaryColor,
                style: {},
              },
            },
          }}
          visible={true}
          onClosePress={hideDeletePopUp}
          title={"Supprimer Contact"}
        >
          <AppText style={{ textAlign: "center" }}>
            Êtes-vous sûr de vouloir supprimer le contact
            {singleContactData?.name} ?
          </AppText>
        </PopUp>
      )}

      <Pressable
        style={[
          styles.cardContainer,

          {
            backgroundColor: "#FFFBF6",
          },
        ]}
        onPress={handleContactSelected}
      >
        {editContactFromStore ? (
          <TextInput
            autoFocus={true}
            placeholder={"Contact Name"}
            value={contactName}
            onChangeText={handleChangeContactName}
          />
        ) : (
          <AppText fontSize={16}>{singleContactData?.name}</AppText>
        )}
        <View style={{ flexDirection: "row" }}>
          {!editContactFromStore && !values.storeAddress.length && (
            <IconCard
              iconName="trash"
              color="#B3B0AD"
              size={18}
              onPress={showDeletePopUp}
            />
          )}
          {!values.storeAddress.length && (
            <Pressable onPress={editContact}>
              <IconCard
                iconName={editContactFromStore ? "checkmark" : "create"}
                color="#B3B0AD"
                size={18}
                disabled
              />
            </Pressable>
          )}
        </View>
      </Pressable>
    </>
  );
};

export default ContactCards;

const styles = StyleSheet.create({
  cardContainer: {
    marginVertical: 4,
    borderRadius: 6,
    paddingVertical: 10,
    paddingHorizontal: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    shadowColor: "#000",
    
    shadowOffset: {
      width: -2, height: 4

    },
    shadowOpacity: 0.32,
    shadowRadius: 6,
    
    elevation: 3,
  },
});
