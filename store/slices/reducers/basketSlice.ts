const basketSlice = {
  initialState: {
    status: "",
    product: [],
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
          product: [
            ...dataSet.product,
            action.payload,
          ],
        };
      }
      //   console.log(" action.payload ********",action.payload);
        
      //     const exist = dataSet.product.filter((d) => d.name.name == action.payload.name.name)
      //     console.log("exist ===>" , exist);
          
      //  if(exist.length < 1){
      //   return {
      //       ...dataSet,
      //       product: [ ...dataSet.product , action.payload],
      //     };
      //  }else{

      //      return {
      //      ...dataSet,
      //      product: [action.payload],
      //    };
      //  }
    },
    unsetLoading: (dataSet, action) => {
      return { ...dataSet, loading: false };
    },
  },
};

export default basketSlice;
