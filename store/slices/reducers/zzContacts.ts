type Contact = {
  name: string;
  publicKey: string;
};

const zzContacts = {
  initialState: {
    contacts: [] as Contact[],
    editMode: false,
  },
  reducers: {
    addContact(dataSet, action) {
      const publicKeyExist: Contact = dataSet.contacts.find(
        (contact: Contact) =>
          contact?.publicKey?.toString() ===
          action?.payload?.publicKey?.toString()
      );

      if (publicKeyExist?.publicKey && publicKeyExist?.publicKey?.length) {
        global.toast.show("Error Occured !", {
          type: "notification",
          data: {
            type: "error",
            description:
              "Contact already exist with the name : " + publicKeyExist?.name,
            showCurrencyNextToTitle: false,
          },
        });
      } else {
        dataSet.contacts.push(action.payload);
      }
    },
    editContact(dataSet, action) {
      const findByPublicKey: Contact = dataSet.contacts.find(
        (contact: Contact) =>
          contact?.publicKey?.toString() ===
          action?.payload?.publicKey?.toString()
      );
      const contactAfterEdit = {
        name: action.payload.name,
        publicKey: findByPublicKey?.publicKey,
      };
      const excludeByPublicKey: Contact[] = dataSet.contacts.filter(
        (contact: Contact) =>
          contact?.publicKey?.toString() !==
          action?.payload?.publicKey?.toString()
      );
      dataSet.contacts = [...excludeByPublicKey, contactAfterEdit];
    },
    deleteContact(dataSet, action) {
      const excludeByPublicKey: Contact[] = dataSet.contacts.filter(
        (contact: Contact) =>
          contact?.publicKey?.toString() !==
          action?.payload?.publicKey?.toString()
      );
      dataSet.contacts = [...excludeByPublicKey];
    },
  },
};

export default zzContacts;
