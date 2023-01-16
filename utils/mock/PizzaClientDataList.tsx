interface User {
  userId: string;
  name: string;
  lastName: string;
  phoneNumber: number;
  email: string;
}

interface Address {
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

interface Panier {
  panierId: string;
  user: User;
  invoice: Invoice;
  status: Status;
}

interface Product {
  productId: string;
  quantity: number;
  price: number;
}
interface Ingrediant {
  IngrediantId: string;
  name: string;
  stock: number;
}

interface Product_Ingrediant {
  productIngrediantId: string;
  product: Product;
  ingrediant: Ingrediant;
}
interface Invoice {
  invoiceId: string;
  date: string;
}
enum Status {
  Placed = "Placed",
  Accepted = "Accepted",
  Prepared = "Prepared",
  Ready = "Ready",
  Pickedup = "Pickedup",
}
