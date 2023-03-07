const favoriteSlice = {
    initialState: {
        status: "",
        product: [],
      },
    reducers: {
        add: (dataSet, action) => {
            return {
              ...dataSet,
              product: [...dataSet.product, action.payload.pizza],
            };
          },
      unsetLoading: (dataSet, action) => {
        return { ...dataSet, loading: false };
      },
    },
  };
  
  export default favoriteSlice;
  