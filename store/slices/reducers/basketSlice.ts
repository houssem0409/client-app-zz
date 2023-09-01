const basketSlice = {
  initialState: {
    status: "",
    product: [],
    extra: [],
  },
  reducers: {
    increaseQuantity: (dataSet, action) => {
      const { name } = action.payload;
      const existingProduct = dataSet.product[0];
      const existingToppingIndex = existingProduct.toppings.findIndex(
        (t) => t.toppingName === name.toppingName
      );

      if (existingToppingIndex !== -1) {
        // If the topping exists, update its quantity
        const updatedToppings = [...existingProduct.toppings];
        updatedToppings[existingToppingIndex] = {
          ...existingProduct.toppings[existingToppingIndex],
          quantity: existingProduct.toppings[existingToppingIndex].quantity + 1,
        };
        return {
          ...dataSet,
          product: [
            {
              ...existingProduct,
              toppings: updatedToppings,
            },
            ...dataSet.product.slice(1),
          ],
        };
      } else {
        // If the topping does not exist, add a new topping
        return {
          ...dataSet,
          product: [
            {
              ...existingProduct,
              toppings: [...existingProduct.toppings, { ...name, quantity: 1 }],
            },
            ...dataSet.product.slice(1),
          ],
        };
      }
    },
    decraseQuantity: (dataSet, action) => {
      const { name } = action.payload;
      const existingProduct = dataSet.product[0];
      const existingToppingIndex = existingProduct.toppings.findIndex(
        (t) => t.toppingName === name.toppingName
      );

      if (existingToppingIndex !== -1) {
        // If the topping exists, update its quantity
        const updatedToppings = [...existingProduct.toppings];

        if (updatedToppings[existingToppingIndex].quantity == 1) {
          updatedToppings.splice(existingToppingIndex, 1);
        } else {
          updatedToppings[existingToppingIndex] = {
            ...existingProduct.toppings[existingToppingIndex],
            quantity:
              existingProduct.toppings[existingToppingIndex].quantity - 1,
          };
        }

        return {
          ...dataSet,
          product: [
            {
              ...existingProduct,
              toppings: updatedToppings,
            },
            ...dataSet.product.slice(1),
          ],
        };
      } else {
        // If the topping does not exist, add a new topping
        return {
          ...dataSet,
          product: [
            {
              ...existingProduct,
              toppings: [...existingProduct.toppings, { ...name, quantity: 1 }],
            },
            ...dataSet.product.slice(1),
          ],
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
    reset: (dataSet, action) => {
      return {
        ...dataSet,
        product: [
          {
            ...dataSet.product[0],
            toppings: [],
          },
          ...dataSet.product.slice(1),
        ],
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
    updateProductQuantityIncrease: (dataSet, action) => {
      const { newQuantity } = action.payload;
      const newProduct = {
        ...dataSet.product[0],
        quantity: newQuantity,
      };
      const newProductList = [newProduct, ...dataSet.product.slice(1)];
      return {
        ...dataSet,
        product: [newProduct],
      };
    },
    updateProductQuantityDecrease: (dataSet, action) => {
      const { newQuantity } = action.payload;
      const newProduct = {
        ...dataSet.product[0],
        quantity: newQuantity,
      };
      const newProductList = [newProduct, ...dataSet.product.slice(1)];
      return {
        ...dataSet,
        product: [newProduct],
      };
    },

    unsetLoading: (dataSet, action) => {
      return { ...dataSet, loading: false };
    },
    addExtra: (dataSet, action) => {
      const { item } = action.payload;

      const existingExtraIndex = dataSet.extra.findIndex(
        (currentItem) => currentItem.name === item.name
      );

      if (existingExtraIndex !== -1) {
        console.log("noo");

        // If extra item exists, update its quantity
        const updatedExtra = [...dataSet.extra];
        updatedExtra[existingExtraIndex] = {
          ...updatedExtra[existingExtraIndex],
          quantity: updatedExtra[existingExtraIndex].quantity + 1,
        };

        return {
          ...dataSet,
          extra: updatedExtra,
        };
      } else {
        console.log("yess");

        // If extra item does not exist, add it to the array
        return {
          ...dataSet,
          extra: [...dataSet.extra, { ...item, quantity: 1 }],
        };
      }
    },
    decreaseQuantityExtra: (dataSet, action) => {
      const { name } = action.payload;
      const existingExtraIndex = dataSet.extra.findIndex(
        (item) => item.name === name
      );

      if (existingExtraIndex !== -1) {
        // If the extra item exists, update its quantity or delete
        const updatedExtra = [...dataSet.extra];

        if (updatedExtra[existingExtraIndex].quantity === 1) {
          updatedExtra.splice(existingExtraIndex, 1);
        } else {
          updatedExtra[existingExtraIndex] = {
            ...updatedExtra[existingExtraIndex],
            quantity: updatedExtra[existingExtraIndex].quantity - 1,
          };
        }

        return {
          ...dataSet,
          extra: updatedExtra,
        };
      } else {
        // Handle cases where extra item does not exist (if needed)
        return dataSet;
      }
    },
    emptyExtras: (dataSet, action) => {
      return {
        ...dataSet,
        extra: [], // Empty the extra array
      };
    },
  },
};

export default basketSlice;
