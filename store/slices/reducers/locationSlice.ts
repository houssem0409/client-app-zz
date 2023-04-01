const locationSlice = {
    initialState: {
        user : {
            latitude : "",
            longtitude : ""
        }
    },
    reducers: {
      setLocation: (dataSet, action) => {

        return { ...dataSet, user: action.payload };
      },
  
    },
  };
  
  export default locationSlice;
  