const locationSlice = {
    initialState: {
        user : {
            latitude : "",
            longtitude : "",
            name : "",
        }
    },
    reducers: {
      setLocation: (dataSet, action) => {

        return { ...dataSet, user: action.payload };
      },
  
    },
  };
  
  export default locationSlice;
  