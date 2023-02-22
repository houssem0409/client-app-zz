export const addOrder = (data: any) => {
  console.log("data ====>" ,data);
  
    console.log(data)
    return fetch(`http://192.168.1.86:3001/Order/create`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        // Authorization: `Bearer ${token}`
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