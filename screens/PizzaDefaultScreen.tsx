import React, { useEffect, useRef, useState } from "react";
import {
  StyleSheet,
  View,
  Modal,
  Pressable,
  Animated,
  Dimensions,
} from "react-native";
import HomeHead from "../components/headers/HomeHead";
import HomeHeader from "../components/headers/HomeHeader";
import DefaultPizzaCommande from "../components/PizzaCards/DefaultPizzaCommande";
import ModalEditAddress from "../components/modals/ModalEditAddress";
import { AppContext, AppContextType } from "../utils/Theme/ThemeContext";
import DefaultPizzaList from "../components/card/DefaultPizzaList";
import ModalFavorite from "../components/modals/ModalFavorite";
import Pizza from "../utils/interfaces/Pizza";
import { WINDOW_HEIGHT } from "@gorhom/bottom-sheet";

import { NavigationContext, useIsFocused } from "@react-navigation/native";
import { useSelector, useStore } from "react-redux";
import { Store } from "redux";
import * as FileSystem from "expo-file-system";
import RNFS from "react-native-fs";

import ModalSwitch from "../components/modals/ModalSwitch";
import {
  getCatalogueTypes,
  getPizzaCatalogue,
  getPizzasPhotosUrls,
  getVersionCatalogue,
  getVersionTopping,
} from "../services/Pizza.service";
import AnimatedLottieView from "lottie-react-native";
import getFromSecureStorage from "../utils/secure-storage/getFromSecureStorage";
import { getSolde } from "../services/User.service";
import { LinearGradient } from "expo-linear-gradient";
import { initializeApp } from "firebase/app";
import SwipperTrack from "../components/SwipperTrack";
import { getOrderNotAssignedByLimit } from "../services/Order.service";
import { getAllIngredientsUrls } from "../services/Ingrediant.service";
import { isEqual } from "lodash";
import ExtraCatalogue from "../components/card/ExtraCatalogue";
import { getExtraCatalogue } from "../services/Extra.service";
import FlotedBasket from "../components/FlotedBasket";
import PressableOptions from "../components/PressableOptions";
import envconf from "../envConf";
import { firebaseConfig } from "../config/firebaseConfig";
import {
  capitalizeFirstLetter,
  disconnectClick,
  requestLocationPermission,
} from "../utils";
import { getAllActiveStores, getAllStores } from "../services/Store.service";
import PizzaSkeletonLoader from "../components/PizzaSkeletonLoader ";
import LottieView from "lottie-react-native";

initializeApp(firebaseConfig);
export const PizzaDefaultScreen = (): React.ReactElement => {
  const [modalhidden, setModalHidden] = useState(false);
  const [modelHiddenAddress, setModelHiddenAddress] = useState<boolean>(false);
  const [myQuantity, setMyQuantity] = useState<number>(1);
  const [pizzaSize, setPizzaSize] = useState<string>("Medium");
  const [selectedPizza, setSelectedPizza] = useState<Pizza>();
  const [catalogue, setCatalogue] = useState<Pizza[]>([]);
  const navigation: any = React.useContext(NavigationContext);

  const {
    networkError,
    setNetworkError,
    setScreenRedirection,
    sellingType,
    modalSwitch,
    setModalSwitch,
    setStatusPermission,
    statusPermission,
  } = React.useContext(AppContext) as AppContextType;
  const [extraCatalogue, setExtraCatalogue] = useState([]);
  const [modalFavoriteHidden, setModalFavoriteHidden] =
    useState<boolean>(false);
  const [showError, setShowError] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [loadingStores, setLoadingStores] = useState<boolean>(false);
  const [loadingIncoming, setLoadingIncoming] = useState<boolean>(false);

  const [errorMessage, setErrorMessage] = useState<string>("");
  const [catalogueType, setCatalogueType] = useState<string>("Pizza");
  const [displayIncommingOrder, setDisplayIncommingOrder] =
    useState<boolean>(false);
  const [position] = useState(new Animated.Value(0));
  const [incommingOrders, setIncommingOrders] = useState([]);
  const [loadingTotaly, setLoadingTotaly] = useState(true);
  const isFocused = useIsFocused();

  const store = useStore() as Store;
  const stateAccount = useSelector(
    (state: Storage) => state?.entities?.accountStatusSlice?.status
  );
  const activeStores: any = useSelector((state: Storage) => {
    return [...state.entities?.activeStoresSlice?.allStores]; // Creates a new array
  });

  const anyActiveStore = () => {
    // Check if there's any store with 'active' set to true
    return activeStores.some((store) => store.store?.active === true);
  };

  const extraState = useSelector(
    (state: Storage) => state?.entities?.basketSlice?.extra
  );
  const extraStateInOrder = useSelector(
    (state: Storage) => state?.entities?.orderSlice?.extra
  );
  const [isVisible, setIsVisible] = useState(false); // Control visibility

  const moveViewToTop = () => {
    setIsVisible(true); // Ensure component is visible before animating
    Animated.timing(position, {
      toValue: 0,
      duration: 250,
      useNativeDriver: true,
    }).start(() => {
      setTimeout(() => setIsVisible(true), 500); // Hide after animation
    });
  };

  const moveViewToBottom = () => {
    setIsVisible(false);
    Animated.timing(position, {
      toValue: 120,
      duration: 250,
      useNativeDriver: true,
    }).start(() => {
      setTimeout(() => setIsVisible(false), 500); // Hide after animation
    });
  };

  const startAnimation = () => {
    moveViewToTop();
    setTimeout(() => {}, 1000);
  };
  const endAnimation = () => {
    moveViewToBottom();
    setTimeout(() => {}, 1000);
  };
  /********************************************Pizza Images Get */
  const version = useSelector(
    (state: Storage) => state?.entities?.catalogueVersionSlice?.version
  );

  const doGetVersionCatalogue = async () => {
    setLoadingTotaly(true);
    try {
      const response = await getVersionCatalogue();

      if (response.status === 500) {
        setNetworkError(true);
        return;
      }

      if (!response?.success) {
        return;
      }

      // Check if all images are cached
      const allImagesCached = await areAllImagesPizzaCached();

      if (
        response.success &&
        (!allImagesCached || response?.content?.version !== version)
      ) {
        store.dispatch({
          type: "catalogueVersionSlice/setVersion",
          payload: { version: response?.content?.version },
        });
        doGetPizzaCatalogue();
      }
      doGetPizzaCatalogueInit();
    } catch (error) {
      setLoading(false);
      console.log("error", error);
    }
  };

  const areAllImagesPizzaCached = async () => {
    const country = await getFromSecureStorage("country");
    try {
      const response = await getPizzasPhotosUrls(country);

      if (!response?.success) {
        return false;
      }

      const cachePromises = response.content.map(async (pizza) => {
        const fullUrl = `${envconf?.SERVER_URL}/photos/download${pizza?.url}`;
        const cachePath = `${RNFS.CachesDirectoryPath}/${fullUrl
          .split("/")
          .pop()}`;
        return await RNFS.exists(cachePath);
      });

      const cacheResults = await Promise.all(cachePromises);

      return cacheResults.every((exists) => exists);
    } catch (error) {
      console.log("Error checking image cache:", error);
      return false;
    }
  };
  const deleteCachedImage = async (cachePath) => {
    try {
      const exists = await RNFS.exists(cachePath);
      if (exists) {
        await RNFS.unlink(cachePath); // Deletes the cached file
        console.log(`Deleted cached image: ${cachePath}`);
      }
    } catch (error) {
      console.error(`Error deleting cached image at ${cachePath}:`, error);
    }
  };
  const cacheImagePizza = async (pizzaImageUrl) => {
    try {
      if (pizzaImageUrl) {
        const uri = await downloadAndCacheImage(pizzaImageUrl);
        return uri;
      }
      // setLoading(false);
    } catch (error) {
      setLoading(false);

      console.error("Error caching the pizza image:", error);
      // You can also return a fallback value or handle the error as needed
      return null; // Returning null if there's an error
    }
  };
  const downloadAndCacheImage = async (imageUrl) => {
    // setLoading(true);

    const cachePath = `${RNFS.CachesDirectoryPath}/${imageUrl
      .split("/")
      .pop()}`;
    await deleteCachedImage(cachePath); // Ensure any existing cache is removed

    const fileExists = await RNFS.exists(cachePath);

    if (!fileExists) {
      try {
        const download = RNFS.downloadFile({
          fromUrl: imageUrl,
          toFile: cachePath,
        });

        await download.promise;

        // Verify the file size (optional)
        const fileInfo = await RNFS.stat(cachePath);
        if (fileInfo.size > 0) {
          setLoading(false);
          setLoadingTotaly(false);

          return cachePath;
        } else {
          // Delete the incomplete file
          await RNFS.unlink(cachePath);
          setLoading(false);
          setLoadingTotaly(false);

          return null;
        }
      } catch (error) {
        setLoadingTotaly(false);

        // Delete the incomplete file on error
        await RNFS.unlink(cachePath).catch(() => {});
        setLoading(false);
        console.error("Error downloading image:", error);
        return null;
      }
    }
    return cachePath;
  };

  const ImagesPizzaDownload = async () => {
    const country = await getFromSecureStorage("country");
    
    try {
      const response = await getPizzasPhotosUrls(country);

      if (response?.status === 500) {
        setNetworkError(true);
        return;
      }

      if (!response?.success) {
        return;
      }

      const pizzasArray = await Promise.all(
        response.content.map(async (pizza) => {
          const fullUrl = `${envconf?.SERVER_URL}/photos/download${pizza?.url}`;
          return {
            url: fullUrl,
            pizza: pizza?.pizza,
            uri: await cacheImagePizza(fullUrl),
            urlS3: pizza?.urlS3,
          };
        })
      );

      store.dispatch({
        type: "pizzaPhotosSlice/setPizzaImages",
        payload: {
          pizzasImages: pizzasArray,
        },
      });
      setLoading(false);
      // setLoadingTotaly(false)
    } catch (error) {
      setLoading(false);
      console.error("Error updating pizza images:", error);
    }
  };
  /*************************************************** */

  const imageAnimation = useSelector(
    (state: Storage) => state?.entities?.animationImagesSlice?.animationImages
  );

  /************************************************* */

  const ImagesAnimationDownload = async () => {
    // setLoading(true);
    const country = await getFromSecureStorage("country");

    getAllIngredientsUrls(country)
      .then((response) => {
        if (response?.status === 500) {
          setNetworkError(true);
          setLoading(false);
          return;
        }
        if (!response?.success) {
          setShowError(true);
          setErrorMessage(response.message);
          setLoading(false);
          return;
        }
        if (response?.success) {
          
          let imageAnimation = [];
          let imageIconUrl = "";
          let iconUrlS3 = "";

          response?.content?.forEach((urisArray) => {
            let urlImages = {
              toppingName: urisArray.topping,
              urls: [],
              urlsS3: [],
            };

            // Get the IconUrl and iconUrlS3 for this topping
            imageIconUrl = `${envconf?.SERVER_URL}/download${urisArray.iconUrl}`;
            iconUrlS3 = urisArray.iconUrlS3; // Add iconUrlS3

            if (urisArray.topping === "Moule") {
              urisArray?.urls.forEach((url, index) => {
                const urlImage = `${envconf?.SERVER_URL}/download${url}`;
                urlImages?.urls?.push(urlImage);
                urlImages?.urlsS3?.push(urisArray.urlsS3[index]); // Add urlsS3
              });
            } else {
              
              urisArray?.urls.forEach((url, index) => {
                const urlImage = `${envconf?.SERVER_URL}/download${url}`;
                urlImages?.urls?.push(urlImage, urlImage, urlImage);
                urlImages?.urlsS3?.push(
                  urisArray.urlsS3[index],
                  urisArray.urlsS3[index],
                  urisArray.urlsS3[index]
                ); // Add urlsS3
              });
            }
            imageAnimation.push({
              urlImages: urlImages,
              imageIconUrl: imageIconUrl,
              iconUrlS3: iconUrlS3, // Add iconUrlS3
            });
          });
          

          download(imageAnimation);
        }
      })
      .catch((error) => {
        setLoading(false);
        setShowError(true);
        setErrorMessage(error);
      });
  };

  const download = async (yourImageArray) => {
    // setLoading(true); // Start loading

    try {
      // Map the array of image objects to promises
      const downloadPromises = yourImageArray.map((imageObject) =>
        downloadAndStoreImage(imageObject)
      );

      // Wait for all promises to resolve
      await Promise.all(downloadPromises);

      console.log("All images downloaded successfully");
      setLoadingTotaly(false);
    } catch (error) {
      setLoading(false); // Stop loading after all downloads are complete
      console.error("Error downloading images:", error);
    } finally {
      setLoading(false); // Stop loading after all downloads are complete
    }
  };

  async function downloadAndStoreImage(imageUrlObject) {
    const { imageIconUrl, iconUrlS3, urlImages } = imageUrlObject;
    const { toppingName, urls, urlsS3 } = urlImages;

    // setLoading(true);
    const uris = await Promise.all(
      urls.map(async (url, index) => {
        try {
          const { uri } = await FileSystem.downloadAsync(
            url,
            FileSystem.documentDirectory +
              toppingName +
              url
                .substring(url.lastIndexOf("/") + 1, url.lastIndexOf(".png"))
                .slice(-3) +
              index
          );

          return uri;
        } catch (error) {
          setLoading(false);
          console.error("Error downloading and storing image:", error);
          return null;
        }
      })
    );

    try {
      const existingImage = imageAnimation.find(
        (image) => image.toppingName === toppingName
      );

      if (Boolean(existingImage) && !isEqual(existingImage?.urls, urls)) {

        store.dispatch({
          type: "animationImagesSlice/updateAnimationImages",
          payload: {
            toppingName,
            uris,
            urls,
            imageIconUrl,
            urlsS3, // Add urlsS3
            iconUrlS3, // Add iconUrlS3
          },
        });
      } else {
        
        store.dispatch({
          type: "animationImagesSlice/setAnimationImages",
          payload: {
            toppingName,
            uris,
            urls,
            imageIconUrl,
            urlsS3, // Add urlsS3
            iconUrlS3, // Add iconUrlS3
          },
        });
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.log("error redux store", error);
    }
  }

  /********************************************** */
  const doGetPizzaCatalogueInit = async () => {
    setLoading(true);
    setLoadingTotaly(true);
    const country = await getFromSecureStorage("country");
    getPizzaCatalogue(capitalizeFirstLetter(country))
      .then(async (response) => {
        setLoadingTotaly(false);

        if (!response?.success && response.status == 500) {
          setScreenRedirection("Home");
          setNetworkError(true);
          setLoading(false);
          return;
        }
        if (!response?.success) {
          setShowError(true);
          setErrorMessage(response.message);
          setLoading(false);

          return;
        }
        if (response.success && response?.status === 200) {
          const targetElement = "PZZ_Start";
          const index = response.content.pizzas.findIndex(
            (item) => item.name === targetElement
          );
          setCatalogue(response.content.pizzas);

          await ImagesPizzaDownload();

          if (index > -1) {
            const [removed] = response.content.pizzas.splice(index, 1);
            response.content.pizzas.unshift(removed);
          }
          try {
            store.dispatch({
              type: "pizzaCatalogueSlice/setCatalogue",
              payload: response.content.pizzas,
            });
          } catch (error) {
            console.log("error redux store -----------", error);
          }
          // setLoading(false);
        } else {
          setCatalogue([]);
          setShowError(true);
          setErrorMessage(response.message);
          setLoading(false);
        }
      })
      .catch((error) => {
        setLoadingTotaly(false);

        setShowError(true);
        setErrorMessage(error);
      })
      .finally(() => {
        setLoading(false);
      });
  };
  const doGetPizzaCatalogue = async () => {
    setLoading(true);

    const country = await getFromSecureStorage("country");
    getPizzaCatalogue(capitalizeFirstLetter(country))
      .then(async (response) => {
        if (!response?.success && response.status == 500) {
          setScreenRedirection("Home");
          setNetworkError(true);
          setLoading(false);
          return;
        }
        if (!response?.success) {
          setShowError(true);
          setErrorMessage(response.message);
          setLoading(false);

          return;
        }
        if (response.success && response?.status === 200) {
          const targetElement = "PZZ_Start";
          const index = response.content.pizzas.findIndex(
            (item) => item.name === targetElement
          );
          setCatalogue(response.content.pizzas);

          await ImagesPizzaDownload();
          if (index > -1) {
            const [removed] = response.content.pizzas.splice(index, 1);
            response.content.pizzas.unshift(removed);
          }
          try {
            store.dispatch({
              type: "pizzaCatalogueSlice/setCatalogue",
              payload: response.content.pizzas,
            });
          } catch (error) {
            console.log("error redux store -----------", error);
          }
          // setLoading(false);
        } else {
          setCatalogue([]);
          setShowError(true);
          setErrorMessage(response.message);
          setLoading(false);
        }
      })
      .catch((error) => {
        setShowError(true);
        setErrorMessage(error);
      })
      .finally(() => {
        setLoading(false);
      });
  };
  /********************************************************** */
  const gettWalletSolde = async () => {
    const publicKey = await getFromSecureStorage("publicKey");
    const token = await getFromSecureStorage("token");
    getSolde({ publicKey: publicKey }, token, setNetworkError)
      .then((response) => {
        if (response.status == 500) {
          setScreenRedirection("Home");
          setNetworkError(true);
          return;
        }
        if (response.success) {
          const sold = response.content.sold;

          try {
            store.dispatch({
              type: "walletSlice/setSolde",
              payload: sold,
            });
          } catch (error) {
            console.log("errorrrr --------------", error);
          }
        }
      })
      .catch((error) => {
        console.log(error.message);
      });
  };
  /*********************************************** */

  const dosetMyQuantity = (quantity: number) => {
    setMyQuantity(quantity);
  };
  const { setSellingType, toggleValue, setToggleValue } = React.useContext(
    AppContext
  ) as AppContextType;
  const resetStore = () => {
    try {
      store.dispatch({
        type: "basketSlice/delete",
        payload: {},
      });
    } catch (error) {
      console.log("error redux store", error);
    }
  };

  const doReset = () => {
    if (isFocused == true) {
      resetStore();
    }
  };
  const productsOrder = useSelector(
    (state: Storage) => state?.entities?.orderSlice?.product
  );
  const cataloguePizza = useSelector(
    (state: Storage) => state?.entities?.pizzaCatalogueSlice?.pizzas
  );
  const extraStateSelector = useSelector(
    (state: Storage) => state?.entities?.orderSlice?.extra
  );

  const doGetIncommingOrders = async () => {
    setLoadingIncoming(true);
    const phoneNumber = await getFromSecureStorage("phoneNumber");
    const token = await getFromSecureStorage("token");
    getOrderNotAssignedByLimit(phoneNumber, 5, 1, token)
      .then((response) => {
        setLoadingIncoming(false);

        if (response.status == 500) {
          setNetworkError(true);
          return;
        }
        if (!response.success) {
          setShowError(true);
          setErrorMessage(response.message);
          return;
        }
        if (response.success) {
          setIncommingOrders(response.content.orders);
        }
      })
      .catch((error) => {
        setLoadingIncoming(false);

        console.log(error);
      });
  };
  const doGetActivePizzaStores = async () => {
    setLoading(true);
    const country = await getFromSecureStorage("country");

    getAllActiveStores()
      .then((response) => {
        setLoading(false);

        if (response?.status === 500) {
          setNetworkError(true);

          return;
        }
        if (!response?.success) {
          console.log(response.message);
          return;
        }

        if (response.success) {
          try {
            store.dispatch({
              type: "activeStoresSlice/setActiveStores",
              payload: { activeStores: response.content, country: country },
            });
          } catch (error) {
            console.log("error redux store", error);
          }
        }
      })
      .catch((error) => {
        setLoading(false);
        setNetworkError(true);

        console.log(error);
      });
  };
  const doGetStores = async () => {
    setLoading(true);
    setLoadingStores(true);

    getAllStores()
      .then((response) => {
        setLoadingStores(false);

        setLoading(false);

        if (response?.status === 500) {
          setNetworkError(true);
          return;
        }
        if (!response?.success) {
          console.log(response.message);
          return;
        }
        if (response.success) {
          const stores = response.content;
          const transformedArray = stores?.map((item) => item?.store);

          try {
            store.dispatch({
              type: "activeStoresSlice/setStores",
              payload: { stores: transformedArray },
            });
          } catch (error) {
            console.log("error redux store", error);
          }
        }
      })
      .catch((error) => {
        setLoadingStores(false);

        setLoading(false);

        setNetworkError(true);
        console.log(error);
      });
  };

  const doGetAllStores = async () => {
    setLoading(true);
    setLoadingStores(true);

    const country = await getFromSecureStorage("country");

    getAllStores()
      .then((response) => {
        setLoadingStores(false);

        setLoading(false);

        if (response?.status === 500) {
          setNetworkError(true);
          return;
        }
        if (!response?.success) {
          console.log(response.message);
          return;
        }
        if (response.success) {
          const stores = response.content;

          try {
            store.dispatch({
              type: "activeStoresSlice/setAllStores",
              payload: { allStores: stores },
            });
          } catch (error) {
            setLoadingStores(false);

            console.log("error redux store", error);
          }
        }
      })
      .catch((error) => {
        setLoading(false);

        setNetworkError(true);
        console.log(error);
      });
  };

  const doGetExtraCatalogue = async () => {
    setLoading(true);

    const country = await getFromSecureStorage("country");

    getExtraCatalogue(capitalizeFirstLetter(country))
      .then((response) => {
        setLoading(false);

        if (response?.status === 500) {
          setNetworkError(true);
          return;
        }
        if (!response?.success) {
          setShowError(true);
          setErrorMessage(response?.message);
          return;
        }
        if (response?.success) {
          setExtraCatalogue(response?.content);
        }
      })
      .catch((error) => {
        setLoading(false);

        console.log(error);
      });
  };

  const versionTopping = useSelector(
    (state: Storage) => state?.entities?.photosVersionSlice?.versionToppingPhoto
  );

  const doGetVersionTopping = () => {
    getVersionTopping()
      .then((response) => {
        if (response.status == 500) {
          setScreenRedirection("Home");
          setNetworkError(true);
          return;
        }
        if (!response?.success) {
          return;
        }
        if (response.success) {
          try {
            store.dispatch({
              type: "photosVersionSlice/setVersion",
              payload: { version: response?.content?.version },
            });
          } catch (error) {
            console.log("error redux store -----------", error);
          }

          if (response?.content?.version == versionTopping) {
            ImagesAnimationDownload();
          } else {
            return;
          }
        }
      })
      .catch((error) => {
        setLoading(false);
        console.log("error", error);
      });
  };

  useEffect(() => {
    if (isFocused) {
      doGetVersionTopping();
      requestLocationPermission(
        setStatusPermission,
        store,
        setLoading,
        navigation,
        () => {}
      );
    } else {
      return;
    }
  }, [isFocused]);

  useEffect(() => {
    if (isFocused) {
      doReset();
      setMyQuantity(1);
      // doGetPizzaCatalogue();
      doGetExtraCatalogue();
      if (Boolean(stateAccount)) {
        gettWalletSolde();
        doGetIncommingOrders();
      }
    }
  }, [isFocused, networkError, activeStores.length]);
  useEffect(() => {
    if (isFocused) {
      doGetVersionCatalogue();
    }
  }, []);
  const isAnimationRunning = useRef(false);
  const hasOrders = productsOrder?.length > 0 || extraStateInOrder?.length > 0;

  useEffect(() => {
    if (isFocused) {
      setCatalogueType((prev) => (prev !== "Pizza" ? "Pizza" : prev));
      setDisplayIncommingOrder((prev) => (prev !== false ? false : prev));

      const hasOrders =
        productsOrder?.length > 0 || extraStateInOrder?.length > 0;
      if (hasOrders && !isAnimationRunning.current) {
        isAnimationRunning.current = true;
        setIsVisible(true);
        startAnimation();
      } else if (!hasOrders && isAnimationRunning.current) {
        setIsVisible(false);

        isAnimationRunning.current = false;
        endAnimation();
      }
    }
  }, [
    isFocused,
    productsOrder?.length,
    extraStateInOrder?.length,
    isAnimationRunning.current,
  ]);

  useEffect(() => {
    if (isFocused) {
      // doGetAllStoresGroupByCountry();
      doGetAllStores();
      doGetStores();
    }
  }, []);
  useEffect(() => {
    if (isFocused) {
      doGetActivePizzaStores();
    }
  }, []);
  const checkSession = async () => {
    const country = await getFromSecureStorage("country");
    const phoneNumber = await getFromSecureStorage("phoneNumber");

    if (!country || !phoneNumber) {
      disconnectClick(
        setSellingType,
        store,
        setToggleValue,
        navigation,
        toggleValue
      );
    }
  };
  const { height: WINDOW_HEIGHT, width: WINDOW_WIDTH } =
    Dimensions.get("window");

  useEffect(() => {
    if (isFocused) {
      checkSession();
    }
  }, []);
  const [types, setTypes] = useState<string[]>([]);
  const [isLoadingTypes, setIsLoadingTypes] = useState(true); // Track loading state

  useEffect(() => {
    if (isFocused) {
      getCatalogueTypes()
        .then((response) => {
          if (response.status === 500) {
            setNetworkError(true);
            return;
          }
          if (response.success && Array.isArray(response.content)) {
            setTypes(response.content);
          }
        })
        .catch((error) => {
          console.error("Error fetching catalogue types:", error);
        })
        .finally(() => {
          setIsLoadingTypes(false); // Set loading to false when fetching is done
        });
    }
  }, [isFocused]);

  return (
    <>
      {loadingStores ? (
        <View
          style={{
            height: "100%",
            width: "100%",
            justifyContent: "center",
            alignItems: "baseline",
          }}
        >
          <LottieView
            source={require("./../assets/load.json")}
            autoPlay
            loop
            style={{ alignSelf: "center", height: "50%", width: "50%" }}
          />
        </View>
      ) : (
        <View style={{ flex: 1 }}>
          <View
            testID="Pizza-default-screen-container-test-id"
            style={[styles.container]}
          >
            <View style={{ maxHeight: "100%", width: "100%" }}>
              <LinearGradient
                colors={
                  !anyActiveStore() && stateAccount.toUpperCase() != "BLOCKED"
                    ? ["#FC8C8C", "#ffffff"]
                    : sellingType == "delivery"
                    ? ["#C6F4E9", "#ffffff"]
                    : ["#FEE3AC", "#ffffff"]
                }
                style={{
                  height: "17%",
                  maxHeight: "17%",
                }}
              >
                <View
                  testID="Pizza-default-header-test-id"
                  style={styles.header}
                >
                  <HomeHeader
                    showTotal={false}
                    setModelHiddenAddress={setModelHiddenAddress}
                    setModalSwitch={setModalSwitch}
                  />
                </View>
                <View testID="Pizza-default-head-test-id" style={styles.head}>
                  <HomeHead
                    setModelHiddenAddress={setModelHiddenAddress}
                    setModalSwitch={setModalSwitch}
                  />
                </View>
              </LinearGradient>
              <PressableOptions
                catalogueType={catalogueType}
                setCatalogueType={setCatalogueType}
                stateAccount={stateAccount}
                setModalFavoriteHidden={setModalFavoriteHidden}
                incommingOrders={incommingOrders}
                loading={loadingIncoming}
                setDisplayIncommingOrder={setDisplayIncommingOrder}
                types={types}
                isLoadingTypes={isLoadingTypes}
              />
              <View
                testID="Pizza-default-list-test-id"
                style={[
                  {
                    justifyContent: "flex-start",
                    width: "100%",
                    alignSelf: "center",
                    // Dynamic maxHeight based on conditions
                    height: "78%",
                    maxHeight:
                      productsOrder?.length > 0 || extraStateInOrder?.length > 0
                        ? "76%"
                        : "68%",
                  },
                ]}
              >
                {catalogueType !== "Extra" ? (
                  <>
                    {loadingTotaly ? (
                      <PizzaSkeletonLoader />
                    ) : (
                      <View
                        style={{
                          height: "100%",
                          padding: 5,
                        }}
                      >
                        <DefaultPizzaList
                          catalogue={catalogue}
                          setModalHidden={setModalHidden}
                          setSelectedPizza={setSelectedPizza}
                          doGetPizzaCatalogue={doGetPizzaCatalogueInit}
                          setCatalogueType={setCatalogueType}
                          catalogueType={catalogueType}
                          isVisible={isVisible}
                        />
                      </View>
                    )}
                  </>
                ) : (
                  <>
                    {loading ? (
                      <AnimatedLottieView
                        source={require("./.././assets/lottie-animations/preloader_art_pizza.json")}
                        autoPlay
                        loop
                        style={{
                          alignSelf: "center",
                          width: "100%",
                          justifyContent: "center",
                          height: "50%",
                        }}
                      />
                    ) : (
                      <View
                        style={{
                          height: "78%",
                        }}
                      >
                        <ExtraCatalogue catalogue={extraCatalogue} />
                      </View>
                    )}
                  </>
                )}
              </View>
              {displayIncommingOrder ? (
                <>
                  <View
                    style={[
                      {
                        height: "35%",
                        width: "100%",
                        bottom:
                          catalogueType == "Extra" && extraState.length >= 0
                            ? WINDOW_HEIGHT * 0.3
                            : WINDOW_HEIGHT * 0.25,
                      },
                    ]}
                  >
                    <SwipperTrack
                      incommingOrders={incommingOrders}
                      setDisplayIncommingOrder={setDisplayIncommingOrder}
                      doGetIncommingOrders={doGetIncommingOrders}
                    />
                  </View>
                </>
              ) : null}
            </View>
          </View>
          <Pressable
            style={{ width: "100%" }}
            testID="Pizza-default-modal-test-id"
          >
            <DefaultPizzaCommande
              setModalHidden={setModalHidden}
              modalhidden={modalhidden}
              setPizzaSize={setPizzaSize}
              dosetMyQuantity={dosetMyQuantity}
              myQuantity={myQuantity}
              pizzaSize={pizzaSize}
              selectedPizza={selectedPizza}
              setSelectedPizza={setSelectedPizza}
            />
          </Pressable>

          {isVisible && catalogueType != "Extra" ? (
            <FlotedBasket
              catalogueType={catalogueType}
              productsOrder={productsOrder}
              extraStateInOrder={extraState}
              position={position}
              extraState={extraState}
              setCatalogueType={setCatalogueType}
              startAnimation={startAnimation}
              isVisible={isVisible}
            />
          ) : catalogueType == "Extra" ? (
            <FlotedBasket
              catalogueType={catalogueType}
              productsOrder={productsOrder}
              extraStateInOrder={extraState}
              position={position}
              extraState={extraState}
              setCatalogueType={setCatalogueType}
              startAnimation={startAnimation}
              isVisible={isVisible}
            />
          ) : (
            <></>
          )}
          <View testID="Pizza-default-modal-edit-address-test-id">
            <Modal
              visible={modelHiddenAddress}
              transparent={true}
              animationType="fade"
              testID="ModalPicker"
            >
              <ModalEditAddress setModelHiddenAddress={setModelHiddenAddress} />
            </Modal>
          </View>
          <View testID="Pizza-topping-favorite-modal-test-id">
            <Modal
              visible={modalFavoriteHidden}
              transparent={true}
              animationType="fade"
              testID="ModalPicker"
            >
              <ModalFavorite setModelHiddenAddress={setModalFavoriteHidden} />
            </Modal>
          </View>
          <View testID="Pizza-order-screen-modal-switch-test-id">
            <Modal
              visible={modalSwitch}
              transparent={true}
              animationType="fade"
            >
              <ModalSwitch setModalSwitch={setModalSwitch} />
            </Modal>
          </View>
        </View>
      )}
    </>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    height: "90%",
    width: "100%",
    backgroundColor: "white",
  },
  header: {
    height: "48%",
  },
  head: {
    height: "52%",
  },
  spinnerTextStyle: {
    color: "#FFF",
  },
  startBtn: {
    height: "90%",
    width: "70%",
    justifyContent: "center",
    alignSelf: "center",
    marginTop: 20,
    borderRadius: 8,
    borderStyle: "solid",
    borderWidth: 2,
    alignItems: "center",
  },
});
