import Address from "./Address";

interface User  {
    id : string,
    FullName : string,
    Email : string,
    phoneNumber : string,
    addresses : Address[],

}
export default User