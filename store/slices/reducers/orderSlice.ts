const orderSlice = {
  initialState: {
    status: "",
    product: [],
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
        updatedToppings[existingToppingIndex] = {
          ...existingProduct.toppings[existingToppingIndex],
          quantity: existingProduct.toppings[existingToppingIndex].quantity - 1,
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
    add: (dataSet, action) => {
      return {
        ...dataSet,
        product: [...dataSet.product, ...action.payload.pizza],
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
    updatePizzaQuantityDecrease: (dataSet, action) => {
      const { productId, newQuantity } = action.payload;
      const updatedDataSet = dataSet.product.map((product) => {
        if (product.id === productId) {
          return { ...product, quantity: newQuantity };
        } else {
          return product;
        }
      });
      const filteredDataSet = updatedDataSet.filter(
        (prod) => prod.quantity > 0
      );
      return { ...dataSet, product: filteredDataSet };
    },
    updatePizzaQuantityIncrease: (dataSet, action) => {
      const { productId, newQuantity } = action.payload;
      const updatedDataSet = dataSet.product.map((product) => {
        if (product.id === productId) {
          return { ...product, quantity: newQuantity };
        } else {
          return product;
        }
      });
      const filteredDataSet = updatedDataSet.filter(
        (product) => product.quantity > 0
      );
      return { ...dataSet, product: filteredDataSet };
    },

    unsetLoading: (dataSet, action) => {
      return { ...dataSet, loading: false };
    },
  },
};

export default orderSlice;
