import saveToSecureStorage from "../utils/secure-storage/saveToSecureStorage";
import { SecureStorageVariablesEnum } from "../utils/secure-storage/secureStorageVariables";

export function handleNavigationFlow(firstTime, completed, currentStatusLocation, navigation) {
  if (firstTime) {
    navigation.navigate("OnBoardingScreens");
  } else {
    if (!currentStatusLocation) {
      navigation.navigate("Autorisation");
      return;
    }

    if (!Boolean(completed)) {
      navigation.navigate("Register");
    } else {
      navigation.navigate("DrawerNavigation");
    }
  }
}
export async function handleDevModeStorageAndDispatch({
  PHONE_NUMBER,
  PUBLIC_KEY,
  PRIVATE,
  TOKEN,
  firstTime,
  completed,
  navigation,
  currentStatusLocation,
  setShowLoading,
  store
}) {
  try {
    // Save data to secure storage
    await saveToSecureStorage(SecureStorageVariablesEnum.PHONE_NUMBER, PHONE_NUMBER);
    await saveToSecureStorage(SecureStorageVariablesEnum.PUBLIC_KEY, PUBLIC_KEY);
    await saveToSecureStorage(SecureStorageVariablesEnum.PRIVATE_KEY, PRIVATE);
    await saveToSecureStorage(SecureStorageVariablesEnum.TOKEN, TOKEN);
    await saveToSecureStorage("accountStatus", "Valid");

    // Dispatch Redux actions
    store.dispatch({ type: "completedProfileSlice/setCompleted" });
    store.dispatch({
      type: "accountStatusSlice/setStatus",
      payload: { status: "Valid" },
    });

    // Update loading state
    setShowLoading(false);

    // Handle navigation after saving and dispatching
    handleNavigationFlow(firstTime, completed, currentStatusLocation, navigation);
  } catch (error) {
    console.error("Error in DEV mode storage and dispatch:", error);
  }
}

export async function handleResponseData(response, setShowLoading, navigation, currentStatusLocation , store) {
  try {
    // Save data to secure storage
    await saveToSecureStorage(SecureStorageVariablesEnum.PHONE_NUMBER, response.content.phoneNumber);
    await saveToSecureStorage(SecureStorageVariablesEnum.PUBLIC_KEY, response.content.publicKey);
    await saveToSecureStorage(SecureStorageVariablesEnum.PRIVATE_KEY, response.content.privateKey);
    await saveToSecureStorage(SecureStorageVariablesEnum.TOKEN, response.content.token);
    await saveToSecureStorage("accountStatus", response.content.AccountStatus);

    // Dispatch Redux actions for profile completion
    if (response.content.isCompleted) {
      store.dispatch({ type: "completedProfileSlice/setCompleted" });
    } else {
      store.dispatch({ type: "completedProfileSlice/unsetCompleted" });
    }

    // Dispatch Redux actions for first-time connection
    if (response.content.firstTime) {
      store.dispatch({ type: "firstTimeConnectSlice/setFirstTime" });
    } else {
      store.dispatch({ type: "firstTimeConnectSlice/unsetFirstTime" });
    }

    // Update account status
    store.dispatch({
      type: "accountStatusSlice/setStatus",
      payload: { status: "Valid" },
    });

    setShowLoading(false);

    // Navigation logic based on first time and completion status
    if (response.content.firstTime) {
      navigation.navigate("OnBoardingScreens");
    } else if (!currentStatusLocation) {
      navigation.navigate("Autorisation");
    } else if (!Boolean(response.content.isCompleted)) {
      navigation.navigate("Register");
    } else {
      navigation.navigate("DrawerNavigation");
    }
  } catch (error) {
    console.error("Error handling response data:", error);
  }
}

export async function saveToSecureStorageData(response) {
  await saveToSecureStorage(SecureStorageVariablesEnum.PHONE_NUMBER, response.content.phoneNumber);
  await saveToSecureStorage(SecureStorageVariablesEnum.PUBLIC_KEY, response.content.publicKey);
  await saveToSecureStorage(SecureStorageVariablesEnum.PRIVATE_KEY, response.content.privateKey);
  await saveToSecureStorage(SecureStorageVariablesEnum.TOKEN, response.content.token);
  await saveToSecureStorage("accountStatus", response.content.AccountStatus);
}

export function handleReduxDispatch(store, dispatchType) {
  try {
    store.dispatch({ type: dispatchType });
  } catch (error) {
    console.error("Redux dispatch error:", error);
  }
}
