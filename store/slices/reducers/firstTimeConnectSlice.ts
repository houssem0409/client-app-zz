const firstTimeConnectSlice = {
    initialState: {
      firstTime : false
    },
    reducers: {
      setFirstTime: (dataSet, action) => {
        return { ...dataSet, firstTime: true };
      },
      unsetFirstTime: (dataSet, action) => {
        return { ...dataSet, firstTime: false };
      },
    },
  };
  
  export default firstTimeConnectSlice;
  