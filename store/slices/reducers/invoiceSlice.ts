const InvoiceSlice = {
    initialState: {
        status: "",
        product: [],
      },
    reducers: {
      setInvoice: (dataSet, action) => {
        return { ...dataSet, product: action.payload };
      },
      unsetLoading: (dataSet, action) => {
        return { ...dataSet, loading: false };
      },
    },
  };
  
  export default InvoiceSlice;
  