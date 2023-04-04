import {
  Ingrediant,
  Address,
  User,
  Panier,
  Invoice,
  Status,
  Product,
  IngrediantStocked,
  Store,
} from "./PizzaClientDataList";

export const listIngrediants: IngrediantStocked[] = [
  {
    ingrediantId: "1415255",
    name: "Basilic",
    stock: 5000,
    type: "Légume",
    price: 2,
  },
  {
    ingrediantId: "1415255",
    name: "Carotte",
    stock: 5000,
    type: "Légume",
    price: 2,
  },
  {
    ingrediantId: "1415255",
    name: "Onion",
    stock: 5000,
    type: "Légume",
    price: 3,
  },
  {
    ingrediantId: "1415255",
    name: "Laitue",
    stock: 5000,
    type: "Légume",
    price: 5,
  },
  {
    ingrediantId: "1415255",
    name: "Poivre",
    stock: 5000,
    type: "Légume",
    price: 4,
  },
  {
    ingrediantId: "1415255",
    name: "Champinion",
    stock: 5000,
    type: "Légume",
    price: 2,
  },
  {
    ingrediantId: "1415255",
    name: "Gruyère",
    stock: 5000,
    type: "Cheese",
    price: 2,
  },
  {
    ingrediantId: "1415255",
    name: "Bleu d'Auvergne",
    stock: 5000,
    type: "Cheese",
    price: 6,
  },

  {
    ingrediantId: "1415255",
    name: "Munster",
    stock: 5000,
    type: "Cheese",
    price: 6,
  },

  {
    ingrediantId: "1415255",
    name: "Brie de Meaux",
    stock: 5000,
    type: "Cheese",
    price: 6,
  },
  {
    ingrediantId: "14141455 ",
    name: "Scalope",
    stock: 6000,
    type: "Viande",
    price: 7,
  },
  {
    ingrediantId: "1425263",
    name: "Poulpe",
    stock: 6000,
    type: "Viande",
    price: 7,
  },
  {
    ingrediantId: "258563",
    name: "Thon",
    stock: 6000,
    type: "Viande",
    price: 7,
  },
  {
    ingrediantId: "585214",
    name: "Cordon Blue",
    stock: 6000,
    type: "Viande",
    price: 7,
  },
  {
    ingrediantId: "4475522",
    name: "Chawarma",
    stock: 6000,
    type: "Viande",
    price: 7,
  },
  {
    ingrediantId: "477656994",
    name: "Scalope panée",
    stock: 6000,
    type: "Viande",
    price: 7,
  },
];

export const listIngrediantsPizza: Ingrediant[] = [
  {
    ingrediantId: "1415255",
    name: "Basilic",
    stock: 5000,
    type: "Légume",
    price: 2,
    count: 2,
  },
  {
    ingrediantId: "1415255",
    name: "Laitue",
    stock: 5000,
    type: "Légume",
    price: 5,
    count: 2,
  },

  {
    ingrediantId: "1415255",
    name: "Champinion",
    stock: 5000,
    type: "Légume",
    price: 2,
    count: 3,
  },

  {
    ingrediantId: "1415255",
    name: "Munster",
    stock: 5000,
    type: "Cheese",
    price: 6,
    count: 4,
  },

  {
    ingrediantId: "1415255",
    name: "Brie de Meaux",
    stock: 5000,
    type: "Cheese",
    price: 6,
    count: 3,
  },
  {
    ingrediantId: "14141455 ",
    name: "Scalope",
    stock: 6000,
    type: "Viande",
    price: 7,
    count: 8,
  },
  {
    ingrediantId: "585214",
    name: "Cordon Blue",
    stock: 6000,
    type: "Viande",
    price: 7,
    count: 2,
  },
];

const data = [
  {
    id: "1",
    size: "28",
    topping: listIngrediantsPizza,
    extraTopping: listIngrediantsPizza,
  },
  {
    id: "1",
    size: "28",
    topping: listIngrediantsPizza,
    extraTopping: listIngrediantsPizza,
  },
];
export const address1: Address = {
  addressId: "141452",
  address: "4020 Avenue Yasser arafet Sahloul",
  latitude: 14,
  longtitude: 12,
};
export const address2: Address = {
  addressId: "141452",
  address: "4020 Avenue Med ali hammi Khzema",
  latitude: 14,
  longtitude: 12,
};

export const product1: Product = {
  productId: "145222022",
  price: 8,
  quantity: 2,
  ingrediant: listIngrediantsPizza,
};
export const product2: Product = {
  productId: "145222021",
  price: 8,
  quantity: 2,
  ingrediant: listIngrediantsPizza,
};
export const panier: Panier = {
  panierId: "14587477",
  status: Status.Placed,
  product: [product1, product2],
};
export const store1: Store = {
  name: "sahloul 4",
  address: "Rue yesser aarafet 4000 - Sahloul4",
};

export const store2: Store = {
  name: "sahloul 4",
  address: "Rue yesser aarafet 4000 - Sahloul4",
};
export const store3: Store = {
  name: "sahloul 4",
  address: "Rue yesser aarafet 4000 - Sahloul4",
};
export const store4: Store = {
  name: "sahloul 4",
  address: "Rue yesser aarafet 4000 - Sahloul4",
};
interface CStore {
  
  publicKey: string;
  store: {
    id: string;
    phoneNumber: string;
    name: string;
    adresses: {
      name: string;
      latitude: number;
      longtitude: number;
    };
  };
}

export const ListStore: CStore[] = [];
export const invoice: Invoice = {
  invoiceId: "1455522",
  date: "01/01/2023",
  panier: panier,
};
export const user: User = {
  userId: "14125257",
  name: "killian",
  lastName: "Mbappé",
  phoneNumber: 58852211,
  email: "killian@gmail.com",
  address: [address1, address2],
  panier: panier,
};

export const defaultStore = {
  publicKey:
    "MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEA8NCnpEROmDrDWn4/bxEUS+4VEjfUGhSI4Q7XZNfdN7+xoM+pjW4HnQWBX2frwuzPars9F0ENAQlp+9F0zOSo3QCrSguPqMhW0+zStzCDVRuxIPOI3HglcDlcnTNzLm0wMDm1veLQD8J2GuaVN31PbniXRNBWzsn7fkrrJ/YIWVojkf5XmpVbqICA38ddb+fLHhMYYf0/LFCMsbpePdzqd2GN8IlXJcawFmfK286kkXraidQa2cMD62oDP6DbeAFsO+JQiTKVgxGagQH25xyqrROiFtmLv/HYkTwdY6BfmVsW1HxKMu8BgofI4zcds6K0i3X/Etxpq2pexudSheABxQIDAQAB",
  store: {
    adresses: {
      latitude: 35.833013,
      longtitude: 10.603472,
      name: "sahloul 4 ",
    },
    id: "641453464b105f2bdc5cffc7",
    name: "store khzema",
    phoneNumber: "94407369",
  },
};
