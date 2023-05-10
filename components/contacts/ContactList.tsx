import React from "react";

import { StyleSheet, View } from "react-native";

import ContactCards from "./ContactCards";

import { useSelector } from "react-redux";

import ContactsDataTypes  from "../../utils/interfaces/ContactsDataTypes";
import { useFormikContext } from "formik";
import AppText from "../Buttons/AppText";

type ContactListProps = {};

const ContactList = ({}: ContactListProps): JSX.Element => {

  const contacts: ContactsDataTypes[] = useSelector(
    (state: Storage) => state?.entities?.zzContacts.contacts
  );

  const [selectedContact, setSelectedContact] = React.useState(null);

  let contactsFromStore = [...contacts];

  const { values }: any = useFormikContext();

  return (
    <>
      <View
        style={{
          marginTop: 8,
        }}
      />
      {contactsFromStore.filter((c) =>
        c?.name?.toLowerCase()?.includes(values?.storeAddress?.toLowerCase())
      ).length ? (
        contactsFromStore
          .filter((c) =>
            c?.name
              ?.toLowerCase()
              ?.includes(values?.storeAddress?.toLowerCase())
          )
          .sort((a, b) =>
            a?.name?.toUpperCase()?.localeCompare(b?.name?.toUpperCase())
          )
          .map((item, index) => {
            return (
              <ContactCards
                key={index + Math.random()}
                singleContactData={item}
                onSelect={setSelectedContact}
                selected={selectedContact}
              />

            );
          })
      ) : contacts.length ? (
        contactsFromStore
          .sort((a, b) =>
            a?.name?.toUpperCase()?.localeCompare(b?.name?.toUpperCase())
          )
          .map((item, index) => {
            return (
              <ContactCards
                key={index}
                singleContactData={item}
                onSelect={setSelectedContact}
                selected={selectedContact}
              />

            );
          })
      ) : (
        <AppText style={{textAlign : "center" , marginTop : 15 }} fontSize={14} fontWeight={400}>Aucun contact pour le moment.</AppText>
      )}
    </>
  );
};

export default ContactList;

const styles = StyleSheet.create({});
// <FlatList
//   style={{
//     marginTop: 8,
//   }}
//   data={
//     contactListData.length === 0
//       ? contacts.sort((a, b) =>
//           a?.name?.toUpperCase()?.localeCompare(b?.name?.toUpperCase())
//         )
//       : contactListData.sort((a, b) =>
//           a?.name?.toUpperCase()?.localeCompare(b?.name?.toUpperCase())
//         )
//   }
//   showsHorizontalScrollIndicator={false}
//   showsVerticalScrollIndicator={false}
//   keyExtractor={(item) => item.publicKey}
//   renderItem={({ item }) => (
//     <ContactCards
//       singleContactData={item}
//       handleChangeStoreAddress={handleChangeStoreAddress}
//       hideCrudIcon={contactListData.length === 0}
//     />
//   )}
// />
