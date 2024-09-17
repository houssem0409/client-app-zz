import * as yup from "yup";

const phoneRegExp =
  /^((\\+[1-9]{1,4}[ \\-]*)|(\\([0-9]{2,3}\\)[ \\-]*)|([0-9]{2,4})[ \\-]*)*?[0-9]{3,4}?[ \\-]*[0-9]{3,4}?$/;

const phoneRegexByCountry = {
  TN: /^[0-9]{8}$/, // Example for Tunisia
  US: /^[2-9]\d{2}[ -]?\d{3}[ -]?\d{4}$/, // Example for the US
  CA: /^[2-9]\d{2}[ -]?\d{3}[ -]?\d{4}$/, // Example for Canada
  // Add more country-specific regex patterns here
};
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
const loginPhoneNumberValidation = (countryCode: string) =>
  yup.object().shape({
    phoneNumber: yup
      .string()
      .required("Le numéro de téléphone est obligatoire")
      .matches(
        phoneRegexByCountry[countryCode] || /^[0-9]{8,15}$/,
        "Numéro de téléphone n'est pas valide"
      )
      .min(8, "Numéro de téléphone est très court")
      .max(15, "Numéro de téléphone est très long"),
  });

export {
  loginValidationSchema,
  infoProfileValidationSchema,
  loginPhoneNumberValidation,
};
