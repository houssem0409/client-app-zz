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
        delete: (dataSet, action) => {
          const product = dataSet.product.filter((product, i) => i !== action.payload.index);
          return { ...dataSet, product };
      },
    },
  };
  
  export default favoriteSlice;
  