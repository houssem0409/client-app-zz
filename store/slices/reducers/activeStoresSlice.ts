const activeStoresSlice = {
    initialState: {
        activeStores : []
    },
    reducers: {
      setStatus: (dataSet, action) => {

        return { ...dataSet, status: action.payload.status };
      },
      setActiveStores: (dataSet, action) => {
        return { ...dataSet, activeStores: action.payload.activeStores };
      }
      
    },
  };
  
  export default activeStoresSlice;
  