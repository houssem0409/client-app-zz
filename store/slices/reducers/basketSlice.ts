const basketSlice = {
  initialState: {
    status: "",
    product: [{selectedPizza : {}}],
  },
  reducers: {
    update: (dataSet, action) => {
      const { name, quantity } = action.payload;
      const existingProductIndex = dataSet.product.findIndex(
        (product) => product.name.name === name.name
      );

      if (existingProductIndex !== -1) {
        return {
          ...dataSet,
          product: dataSet.product.map((product, index) => {
            if (index === existingProductIndex) {
              return {
                ...product,
                quantity: quantity,
              };
            }
            return product;
          }),
        };
      } else {
        return {
          ...dataSet,
          product: [...dataSet.product, action.payload],
        };
      }
    },
    add: (dataSet, action) => {
      return {
        ...dataSet,
        product: [...dataSet.product, action.payload.selectedPizza],
      };
    },
    delete: (dataSet, action) => {
      return {
        ...dataSet,
        product: [],
      };
    },
    updatePizza: (dataSet, action) => {
      const { currentPizza, newPizza } = action.payload;
      const existingProductIndex = dataSet.product.findIndex(
        (product) => product.id === currentPizza.id
      );
      
   
      
        return {
          ...dataSet,
          product: [newPizza],
        };
    
    },
    
    unsetLoading: (dataSet, action) => {
      return { ...dataSet, loading: false };
    },
  },
};

export default basketSlice;
