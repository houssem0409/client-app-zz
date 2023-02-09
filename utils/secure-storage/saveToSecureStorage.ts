import * as SecureStore from "expo-secure-store";

async function saveToSecureStorage(key: string, value: string): Promise<void> {
  try {
    await SecureStore.setItemAsync(key, value);
  } catch (error) {
    console.error("Error in saveToSecureStorage : ", error.message);
  }
}

export default saveToSecureStorage;
