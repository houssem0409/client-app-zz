const addressBookSlice = {
    initialState: {
        address : {
            name: "",
            isSelected: true,
            latitude: null,
            longtitude: null,
            id: ""
          }
    },
    reducers: {
      setAddress: (dataSet, action) => {

        return { ...dataSet, address: action.payload.selected };
      },
      
    },
  };
  
  export default addressBookSlice;
  