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
      const product = dataSet.product.filter(
        (product, i) => i !== action.payload.index
      );
      return { ...dataSet, product };
    },
    setQuantity: (dataSet, action) => {
      const { id, quantity } = action.payload;

      const updatedProducts = dataSet.product.map((prod) =>
        prod.id === id ? { ...prod, quantity } : prod
      );
      return { ...dataSet, product: updatedProducts };
    },
    setAllQuantitiesToOne: (dataSet) => {
      return {
        ...dataSet,
        product: dataSet.product.map((prod) => ({ ...prod, quantity: 1 })),
      };
    },
  },
};

export default favoriteSlice;
