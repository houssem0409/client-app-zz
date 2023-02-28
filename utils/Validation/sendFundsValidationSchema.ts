import { TFunction } from "i18next";

import * as yup from "yup";

let patternTwoDigisAfterComma = /^\d+(\.\d{0,3})?$/;

const sendFundsValidationSchema = () => {
  return yup.object().shape({
    storeAddress: yup
      .string()
      .required("Le code du recepteur est obligatoire"),
    fundsToTransfer: yup
      .number()
      .positive("Le montant à transférer doit etre positive")
      .typeError(
        "Le montant à transférer doit etre un nombre valide"
      )
      .test(
        "is-decimal",
        
          "The amount should be a decimal with maximum three digits after comma"
        ,
        (val: any) => {
          if (val != undefined) {
            return patternTwoDigisAfterComma.test(val);
          }
          return true;
        }
      )
      .required("Le montant à transférer est obligatoire"),
  });
};

export default sendFundsValidationSchema;
