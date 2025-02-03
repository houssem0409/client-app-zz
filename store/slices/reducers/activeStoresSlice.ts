const activeStoresSlice = {
  initialState: {
    activeStores: [],
    allStores: [],
    stores: [],
  },
  reducers: {
    setStatus: (dataSet, action) => {
      return { ...dataSet, status: action.payload.status };
    },
    setActiveStores: (dataSet, action) => {
      const filteredStores = action.payload.activeStores.filter(
        (store) => store?.store?.country === action?.payload?.country
      );
      return { ...dataSet, activeStores: filteredStores };
    },
    setAllStores: (dataSet, action) => {
      return { ...dataSet, allStores: action.payload.allStores };
    },
    updateStore: (dataSet, action) => {
      const { storeId, updatedData } = action.payload;
    
    
      // Find and update the store
      const updatedStores = dataSet.allStores.map((store) =>
        store.id === storeId ? { ...store, ...updatedData } : store
      );
      
      
      return {
        ...dataSet,
        allStores: updatedStores,
      };
    },
    setStores: (dataSet, action) => {
      return { ...dataSet, stores: action.payload.stores };
    },
  },
};

export default activeStoresSlice;
