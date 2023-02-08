const basketSlice = {
  initialState: {
    status: "",
    product: [],
  },
  reducers: {
    update: (dataSet, action) => {
        console.log(" action.payload ********",action.payload);
        
          const exist = dataSet.product.filter((d) => d.name.name == action.payload.name.name)
          console.log("exist ===>" , exist);
          
       if(exist.length < 1){
        return {
            ...dataSet,
            product: [ ...dataSet.product , action.payload],
          };
       }else{

           return {
           ...dataSet,
           product: [action.payload],
         };
       }
    },
    unsetLoading: (dataSet, action) => {
      return { ...dataSet, loading: false };
    },
  },
};

export default basketSlice;
