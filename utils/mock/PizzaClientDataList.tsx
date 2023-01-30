export interface User {
  userId: string;
  name: string;
  lastName: string;
  phoneNumber: number;
  email: string;
  address : Address[],
  panier : Panier
}

export interface Address {
  addressId: string;
  address: string;
  latitude: number;
  longtitude: number;
}
interface User_Address {
  userAddressId: string;
  address: Address;
  user: User;
}

export interface Panier {
  panierId: string;
  product : Product[]
  invoice: Invoice;
  status: Status;
}

export interface Product {
  productId: string;
  quantity: number;
  price: number;
  ingrediant : Ingrediant[]
}
export interface Ingrediant {
  ingrediantId: string;
  name: string;
  stock: number;
  type : string;
  price : number;
  count : number
}
export interface IngrediantStocked {
  ingrediantId: string;
  name: string;
  stock: number;
  type : string;
  price : number;
}

interface Product_Ingrediant {
  productIngrediantId: string;
  product: Product;
  ingrediant: Ingrediant;
}
export interface Invoice {
  invoiceId: string;
  date: string;
}
export interface Store {
  name : string,
  address : string
}
export enum Status {
  Placed = "Placed",
  Accepted = "Accepted",
  Prepared = "Prepared",
  Ready = "Ready",
  Pickedup = "Pickedup",
}
