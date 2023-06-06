import _ from "lodash";
const equalsCheck = (a, b) => {
  return JSON.stringify(a) === JSON.stringify(b);
};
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
      const { pizza, newQuantity } = action.payload;

      // Check if the product already exists in the array
      const existingProductIndex = dataSet.product.findIndex(
        (p) =>
          equalsCheck(p.toppings, action.payload.pizza[0].toppings) &&
          p.name === action.payload.pizza[0].name &&
          p.size === action.payload.pizza[0].size &&
          p.doughPrice === action.payload.pizza[0].doughPrice
      );

      if (existingProductIndex !== -1) {
        // If the product exists, update its quantity
        const updatedProduct = {
          ...dataSet.product[existingProductIndex],
          quantity:
            dataSet.product[existingProductIndex].quantity +
            action.payload.pizza[0].quantity,
        };

        return {
          ...dataSet,
          product: [
            ...dataSet.product.slice(0, existingProductIndex),
            updatedProduct,
            ...dataSet.product.slice(existingProductIndex + 1),
          ],
        };
      } else {
        // If the product doesn't exist, add it to the array
        return {
          ...dataSet,
          product: [...dataSet.product, action.payload.pizza[0]],
        };
      }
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
      const { productToFind, newQuantity } = action.payload;

      const updatedDataSet = dataSet.product.map((product) => {
        if (_.isEqual(productToFind, product)) {
          return { ...product, quantity: product.quantity - 1 };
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
      const { productToFind, newQuantity } = action.payload;
      const updatedDataSet = dataSet.product.map((product) => {
        if (_.isEqual(productToFind, product)) {
          return { ...product, quantity: product.quantity + 1 };
        } else {
          return product;
        }
      });
      const filteredDataSet = updatedDataSet.filter(
        (product) => product.quantity > 0
      );
      return { ...dataSet, product: filteredDataSet };
    },
    deleteOneProduct: (dataSet, action) => {
      const { productToFind, newQuantity } = action.payload;

      const filteredDataSet = dataSet.product.filter(
        (product) => !_.isEqual(productToFind, product)
      );

      return { ...dataSet, product: filteredDataSet };
    },
    // deleteOneProduct: (dataSet, action) => {
    //   const { productToFind, newQuantity } = action.payload;

    //   const deletedDataSet = dataSet.product.map((product) => {
    //     if (_.isEqual(productToFind, product)) {
    //       const filteredDataSet = deletedDataSet.filter(
    //         (product) => product != productToFind
    //       );
    //       return { ...dataSet, product: filteredDataSet };
    //     } else {
    //       return product;
    //     }
    //   });

    //   return { ...dataSet, product: deletedDataSet };
    // },

    unsetLoading: (dataSet, action) => {
      return { ...dataSet, loading: false };
    },
  },
};

export default orderSlice;
