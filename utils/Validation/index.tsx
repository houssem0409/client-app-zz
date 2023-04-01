import * as yup from "yup";
const phoneRegExp =
  /^((\\+[1-9]{1,4}[ \\-]*)|(\\([0-9]{2,3}\\)[ \\-]*)|([0-9]{2,4})[ \\-]*)*?[0-9]{3,4}?[ \\-]*[0-9]{3,4}?$/;
const fullNameRegExp = /^[a-zA-Z]+ [a-zA-Z]+$/;
const loginValidationSchema = yup.object().shape({
  email: yup
    .string()
    .email("entrer un email valide")
    .required("addresse mail est obligatoire "),
  fullName: yup
    .string()
    .required("le nom est obligatoire")
    // .matches(fullNameRegExp, "svp entrer un nom valide")
    .min(
      3,
      ({ min }) => `nom et prénom doit comporter au moins ${min} characters`
    ),
  phonenumber: yup
    .string()
    .required("required")
    .matches(phoneRegExp, "Numéro de téléphone n'est pas valide")
    .min(8, "Numéro de téléphone est très court")
    .max(8, "Numéro de téléphone est très long"),
});
const infoProfileValidationSchema = yup.object().shape({
  email: yup
    .string()
    .email("entrer un email valide")
    .required("addresse mail est obligatoire "),
  fullName: yup
    .string()
    .min(
      3,
      ({ min }) => `nom et prénom doit comporter au moins ${min} characters`
    )
    .required("le nom est obligatoire"),
  // .matches(fullNameRegExp, "svp entrer un nom valide"),
});
const loginPhoneNumberValidation = yup.object().shape({
  phoneNumber: yup
    .string()
    .required("le numéro de téléphone est obligatoire")
    .matches(phoneRegExp, "Numéro de téléphone n'est pas valide")
    .min(8, "Numéro de téléphone est très court")
    .max(8, "Numéro de téléphone est très long"),
});

export {
  loginValidationSchema,
  infoProfileValidationSchema,
  loginPhoneNumberValidation,
};
