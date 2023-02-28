import { Store } from "redux";
import { postRequest } from "../../utils/axios";
import getFromSecureStorage from "../../utils/secure-storage/getFromSecureStorage";
import { getInjectedStore } from "../../store/storeInterceptor";


type DataFromAxiosType = {
  data: {
    success: boolean;
    message: string;
    status: number;
    content: Record<string, any>;
  };
};
type RequestBody = {
  publicKey: string;
};

async function getWalletSolde(): Promise<void> {
  console.log("yesss");
  
  try {
    getInjectedStore()?.dispatch({
      type: "loadingSlice/setLoading",
    });

    const publicKeyFromSecureStorage = await getFromSecureStorage("publicKey");

    const tokenFromSecureStorage = await getFromSecureStorage("token");

    if (
      !publicKeyFromSecureStorage &&
      !publicKeyFromSecureStorage.length &&
      !tokenFromSecureStorage &&
      !tokenFromSecureStorage.length
    ) {
      return;
    }

    const body: RequestBody = {
      publicKey: publicKeyFromSecureStorage,
    };

    const { data }: DataFromAxiosType = await postRequest(
      `/wallet/sold`,
      body,

      {
        headers: {
          Authorization: `Bearer ${tokenFromSecureStorage}`,
        },
      }
    );

    if (!data?.success) {
      throw new Error("Error while getting the wallet sold");
    }

    getInjectedStore()?.dispatch({
      type: "walletSlice/setSolde",
      payload: data?.content?.sold ?? 0,
    });

    getInjectedStore()?.dispatch({
      type: "loadingSlice/unsetLoading",
    });
  } catch (error) {
    getInjectedStore()?.dispatch({
      type: "loadingSlice/unsetLoading",
    });

    console.error("Error in getWalletSolde function : ", error.message);

    global.toast?.hideAll();

    global?.toast?.show(args.t("Connection Error"), {
      type: "notification",
      data: {
        type: "error",
        description: args.t("Check internet or try again later."),
        showCurrencyNextToTitle: false,
      },
    });
  }
}

export default getWalletSolde;
