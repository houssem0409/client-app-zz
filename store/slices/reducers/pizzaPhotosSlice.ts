const pizzaPhotosSlice = {
  initialState: {
    pizzasImages: [],
  },
  reducers: {
    setPizzaImages: (state, action) => {
      const { pizzasImages } = action.payload;

      // Set the pizzasImages array directly from the payload
      return {
        ...state,
        pizzasImages,
      };
    },
    updatePizzaImages: (state, action) => {
      const { pizzaName, uri, url } = action.payload;

      // Find the index of the existing pizza image with the matching pizzaName
      const existingPizzaIndex = state.pizzasImages.findIndex(
        (pizza) => pizza.pizzaName === pizzaName
      );

      if (existingPizzaIndex !== -1) {
        // Update the existing pizza image object with new uri and url
        const updatedPizzas = state.pizzasImages.map((pizza, index) =>
          index === existingPizzaIndex ? { ...pizza, uri, url } : pizza
        );

        return {
          ...state,
          pizzasImages: updatedPizzas,
        };
      } else {
        // If pizzaName doesn't exist, do nothing or handle as needed
        return state;
      }
    },
  },
};

export default pizzaPhotosSlice;
