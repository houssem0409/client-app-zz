import getFromSecureStorage from "../getFromSecureStorage";
import * as SecureStore from "expo-secure-store";

jest.mock("expo-secure-store", () => ({
  getItemAsync: jest.fn(),
}));

describe("getFromSecureStorage", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should call getItemAsync with correct arguments", async () => {
    await getFromSecureStorage("key");

    expect(SecureStore.getItemAsync).toHaveBeenCalledWith("key");
  });

  it("should return value from getItemAsync", async () => {
    (
      SecureStore.getItemAsync as jest.MockedFunction<
        typeof SecureStore.getItemAsync
      >
    ).mockResolvedValue("value");

    const result = await getFromSecureStorage("key");

    expect(result).toBe("value");
  });

  it("should return null when getItemAsync returns falsy value", async () => {
    (
      SecureStore.getItemAsync as jest.MockedFunction<
        typeof SecureStore.getItemAsync
      >
    ).mockResolvedValue(null);

    const result = await getFromSecureStorage("key");

    expect(result).toBe(null);
  });

  it("should handle error when getItemAsync fails", async () => {
    const error = new Error("getItemAsync failed");
    (
      SecureStore.getItemAsync as jest.MockedFunction<
        typeof SecureStore.getItemAsync
      >
    ).mockRejectedValue(error);
    const consoleSpy = jest.spyOn(console, "error").mockImplementation();

    await getFromSecureStorage("key");

    expect(consoleSpy).toHaveBeenCalledWith(
      "Error in getFromSecureStorage : ",
      error.message
    );
    consoleSpy.mockRestore();
  });
});
