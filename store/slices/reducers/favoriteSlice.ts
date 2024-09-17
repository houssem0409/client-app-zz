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
      setQuantity: (dataSet, action) => {
        const { id, quantity } = action.payload;
        console.log("id" , "quantity" , id , quantity);
        
        const updatedProducts = dataSet.product.map((prod) =>
          prod.id === id ? { ...prod, quantity } : prod
        );
        return { ...dataSet, product: updatedProducts };
      },
    },
  };
  
  export default favoriteSlice;
  