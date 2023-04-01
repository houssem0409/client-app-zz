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
 
    },
  };
  
  export default storeSlice;
  