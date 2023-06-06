import { TFunction } from "i18next";
import { Store } from "redux";
import { postRequest } from "../../utils/axios";
import getFromSecureStorage from "../../utils/secure-storage/getFromSecureStorage";
import { getInjectedStore } from "../../store/storeInterceptor";

type Args = {
  page: number;
  callback: (data: any) => void;
  setLoading: (args: boolean) => void;
};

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
  page: number;
  setLoading?: (args: boolean) => void;
};

async function getTransactionsHistory(args: Args): Promise<void> {
  try {
    getInjectedStore()?.dispatch({
      type: "loadingSlice/setLoading",
    });
    args.setLoading(true);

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
      page: args.page,
    
    };

    const { data }: DataFromAxiosType = await postRequest(
      `/wallet/Alltransactions`,
      body,
      {
        headers: {
          Authorization: `Bearer ${tokenFromSecureStorage}`,
        },
      }
    );

    if (!data?.success) {
      throw new Error("Error while getting transaction history");
    }
    if (args.page === 1) {
      args.callback([...(data.content.transactions ?? [])]);
    } else {
      args.callback((oldData) => [
        ...(oldData ?? []),
        ...(data.content.transactions ?? []),
      ]);
    }

    getInjectedStore()?.dispatch({
      type: "loadingSlice/unsetLoading",
    });
    args.setLoading(false);

  } catch (error) {
    getInjectedStore()?.dispatch({
      type: "loadingSlice/unsetLoading",
    });
    args.setLoading(false);

    console.error("Error in getTransactionsHistory function : ", error.message);

    global?.toast?.hideAll();

    global?.toast?.show("Connection Error", {
      type: "notification",
      data: {
        type: "error",
        description: "Check internet or try again later.",
        showCurrencyNextToTitle: false,
      },
    });
  } finally{
    args.setLoading(false);

  }
}

export default getTransactionsHistory;
