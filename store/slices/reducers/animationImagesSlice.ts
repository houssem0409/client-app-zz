const animationImagesSlice = {
  initialState: {
    animationImages: [],
  },
  reducers: {
    setAnimationImages: (state, action) => {
      const { toppingName, uris, urls, imageIconUrl } = action.payload;
      // console.log("action" , action.payload);

      // Check if the toppingName already exists in the array
      const existingImageIndex = state.animationImages.findIndex(
        (image) => image.toppingName === toppingName
      );

      if (existingImageIndex === -1) {
        // If toppingName doesn't exist, add the new image object
        const newImageObject = {
          toppingName,
          uris,
          urls,
          imageIconUrl,
        };

        return {
          ...state,
          animationImages: [...state.animationImages, newImageObject],
        };
      } else {
        // If toppingName already exists, don't modify the state

        return state;
      }
    },
    updateAnimationImages: (state, action) => {
      const { toppingName, uris, urls, imageIconUrl } = action.payload;

      // Find the index of the existing image with the matching toppingName
      const existingImageIndex = state.animationImages.findIndex(
        (image) => image.toppingName === toppingName
      );

      if (existingImageIndex !== -1) {
        // Update the existing image object with new uris and urls
        const updatedImages = state.animationImages.map((image, index) =>
          index === existingImageIndex
            ? { ...image, uris, urls, imageIconUrl }
            : image
        );

        return {
          ...state,
          animationImages: updatedImages,
        };
      } else {
        return state;
      }
    },
  },
};

export default animationImagesSlice;
