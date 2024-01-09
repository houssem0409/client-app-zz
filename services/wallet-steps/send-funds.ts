
import { Store } from "redux";

import { postRequest } from "../../utils/axios";

import getFromSecureStorage from "../../utils/secure-storage/getFromSecureStorage";
import getWalletSolde from "./get-wallet-solde";
import { getInjectedStore } from "../../store/storeInterceptor";

type Args = {
  receiverPublicKey: string;
  amount: number;
  navigation: any;
  note: string;
  setLoading : any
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
  senderPublicKey: string;
  senderPrivateKey: string;
  receiverPublicKey: string;
  amount: number;
  note: string;
  setLoading : any
};

async function sendFunds(args: Args): Promise<void> {
  args.setLoading(true)
  try {
    getInjectedStore()?.dispatch({
      type: "loadingSlice/setLoading",
    });

    const publicKeyFromSecureStorage = await getFromSecureStorage("publicKey");

    const privateKeyFromSecureStorage = await getFromSecureStorage(
      "privateKey"
    );

    const tokenFromSecureStorage = await getFromSecureStorage("token");

    if (
      !publicKeyFromSecureStorage &&
      !publicKeyFromSecureStorage.length &&
      !privateKeyFromSecureStorage &&
      !privateKeyFromSecureStorage.length &&
      !tokenFromSecureStorage &&
      !tokenFromSecureStorage.length
    ) {
      return;
    }

    const body: RequestBody = {
      senderPublicKey: publicKeyFromSecureStorage,
      senderPrivateKey: privateKeyFromSecureStorage,
      receiverPublicKey: args.receiverPublicKey,
      amount: args.amount,
      note: args.note,
      setLoading : args.setLoading
    };

    const { data }: DataFromAxiosType = await postRequest(
      `/wallet/transfer`,
      body,

      {
        headers: {
          Authorization: `Bearer ${tokenFromSecureStorage}`,
        },
      }
    );

    args.setLoading(false)

    if (!data?.success) {
      args.navigation.replace("SendFundsScreen");

      getInjectedStore()?.dispatch({
        type: "loadingSlice/unsetLoading",
      });
      global?.toast?.hideAll();

      global?.toast?.show("Error has occured !", {
        type: "notification",
        data: {
          type: "error",
          description: data?.message,
          showCurrencyNextToTitle: false,
        },
      });
      return;
    }

    args.navigation.navigate("WalletHome");

    getInjectedStore()?.dispatch({
      type: "loadingSlice/unsetLoading",
    });

    getWalletSolde();

    global?.toast?.hideAll();

    global?.toast?.show(" -  " + args.amount, {
      type: "notification",
      data: {
        type: "success",
        description: "Le transfer est fait avec succès",
        showCurrencyNextToTitle: true,
      },
    });
  } catch (error) {
    args.setLoading(false)

    args.navigation.replace("SendFundsScreen");

    getInjectedStore()?.dispatch({
      type: "loadingSlice/unsetLoading",
    });

    console.error("Error in sendFunds function : ", error.message);

    global?.toast?.hideAll();

    global.toast.show("Connection Error", {
      type: "notification",
      data: {
        type: "error",
        description: "Check internet or try again later.",
        showCurrencyNextToTitle: false,
      },
    });
  }
}

export default sendFunds;
