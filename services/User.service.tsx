import { user } from "../utils/mock/IngrediantFakeData";

export const getUser = () => {
  return fetch(`http://192.168.1.46:3001`, {
    method: "GET",
  })
    .then((response) => {
      return user;
    })
    .catch((err) => {
      return user;
    });
};

export const postPhoneNumber = (data: object) => {
  return fetch(`http://192.168.1.46:3001/Client/sendOtpSms`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  })
    .then((response) => {
      return response.json();
    })
    .catch((err) => {
      console.log(err);
    });
};

export const verifCode = (data: object) => {
  return fetch(`http://192.168.1.46:3001/Client/validateOtp`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  })
    .then((response) => {
      return response.json();
    })
    .catch((err) => {
      console.log(err);
    });
};
export const getAddresses = (phoneNumber: any , token : any) => {
  return fetch(`http://192.168.1.46:3001/Client/${phoneNumber}/Adresses`, {
    method: "GET",
    headers: {
      Accept: 'application/json', 
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
  },
  })
    .then((response) => {
      
      return response.json();
    })
    .catch((err) => {
      console.log(err);
    });
};

export const addAddress = (data: object , token : any) => {
  return fetch(`http://192.168.1.46:3001/Client/Adress`, {
    method: "POST",
    headers: {
      Accept: 'application/json', 
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
  },
    body: JSON.stringify(data),
  })
    .then((response) => {
      return response.json();
    })
    .catch((err) => {
      console.log(err);
    });
};

export const deleteAddress = (id: string, phone: string , token : any) => {
  return fetch(`http://192.168.1.46:3001/Client/Adress/${phone}/${id}`, {
    method: "DELETE",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
  })
    .then((response) => {
      return response.json();
    })
    .catch((err) => {
      console.log(err);
    });
};


export const updateAddress = (id: string, phone: object , token : any) => {
  return fetch(`http://192.168.1.46:3001/Client/Adresses/${id}`, {
    method: "PATCH",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(phone),
  })
    .then((response) => {
      return response.json();
    })
    .catch((err) => {
      console.log(err);
    });
};

export const addInfoProfile = (data: object , token : any) => {
  console.log(data)
  return fetch(`http://192.168.1.46:3001/Client/Profile`, {
    method: "PATCH",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(data),
  })
    .then((response) => {
      return response.json();
    })
    .catch((err) => {
      console.log(err);
    });
};

export const getProfileInfo = (phoneNumber: string , token : any ) => {
  
  return fetch(`http://192.168.1.46:3001/Client/${phoneNumber}`, {
    method: "GET",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
  })
    .then((response) => {
      return response.json();
    })
    .catch((err) => {
      console.log(err);
    });
};


export const getPizzaCatalogue = () => {
  return fetch(`http://192.168.1.46:3001/Pizza/Catalogue`, {
    method: "GET",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      // Authorization: `Bearer ${token}`
    },
  })
    .then((response) => {
      return response.json();
    })
    .catch((err) => {
      console.log(err);
    });
};

export const getPizzaBySize = (name : string , size : string) => {
  return fetch(`http://192.168.1.46:3001/Pizza/${name}/${size}`, {
    method: "GET",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      // Authorization: `Bearer ${token}`
    },
  })
    .then((response) => {
      return response.json();
    })
    .catch((err) => {
      console.log(err);
    });
};

export const getSolde = (data : any , token : any) => {
  return fetch(`http://192.168.1.46:3001/wallet/sold`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(data),
  })
    .then((response) => {
      return response.json();
    })
    .catch((err) => {
      console.log(err);
    });
};


export const cancelOrderStatus = (data : any , token : any , id: any) => {
  return fetch(`http://192.168.1.46:3001/Order/${id}/update-status`, {
    method: "PATCH",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(data),
  })
    .then((response) => {
      return response.json();
    })
    .catch((err) => {
      console.log(err);
    });
};





