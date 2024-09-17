const pizzaCatalogueSlice = {
  initialState: {
    pizzas: [],
  },
  reducers: {
    setCatalogue: (state, action) => {
      state.pizzas = action.payload;
    },
  },
};

export default pizzaCatalogueSlice;
