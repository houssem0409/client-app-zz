const pizzaCatalogueSlice = {
  initialState: {
    pizzas: [],
  },
  reducers: {
    setCatalogue: (state, action) => {
      state.pizzas = action.payload;
    },
    resetCatalogue: (state) => {
      state.pizzas = [];
    },
  },
};

export default pizzaCatalogueSlice;
