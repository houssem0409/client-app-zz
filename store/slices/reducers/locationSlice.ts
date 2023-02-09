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
      unsetLoading: (dataSet, action) => {
        return { ...dataSet, loading: false };
      },
    },
  };
  
  export default locationSlice;
  