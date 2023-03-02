const storeSlice = {
    initialState: {
        store : {}
    },
    reducers: {
      setStore: (dataSet, action) => {
        const {currentStore} = action.payload 
        return { ...dataSet,
            store : currentStore 
        };
      },
    //   unsetLoading: (dataSet, action) => {
    //     return { ...dataSet, loading: false };
    //   },
    },
  };
  
  export default storeSlice;
  