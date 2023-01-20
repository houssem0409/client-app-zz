import * as yup from 'yup'
const phoneRegExp = /^((\\+[1-9]{1,4}[ \\-]*)|(\\([0-9]{2,3}\\)[ \\-]*)|([0-9]{2,4})[ \\-]*)*?[0-9]{3,4}?[ \\-]*[0-9]{3,4}?$/

const loginValidationSchema = yup.object().shape({
    email: yup
      .string()
      .email("Please enter valid email")
      .required('Email Address is Required'),
    fullName: yup
      .string()
      .min( 3, ({ min }) => `fullname must be at least ${min} characters`)
      .required('FullName is required'),
      phonenumber : yup.string()
      .required("required")
      .matches(phoneRegExp, 'Phone number is not valid')
      .min(8, "phone number too short")
      .max(8, "phone number too long"),
  })
  const infoProfileValidationSchema = yup.object().shape({
    email: yup
      .string()
      .email("Please enter valid email")
      .required('Email Address is Required'),
    fullName: yup
      .string()
      .min( 3, ({ min }) => `fullname must be at least ${min} characters`)
      .required('FullName is required'),
      phonenumber : yup.string()
      .required("required")
      .matches(phoneRegExp, 'Phone number is not valid')
      .min(8, "phone number too short")
      .max(8, "phone number too long"),
      address : yup.string()
      .required("required")
      .min(20, "phone number too short")
      .max(100, "phone number too long"), 
      
  })
  const loginPhoneNumberValidation = yup.object().shape({
  
      phoneNumber : yup.string()
      .required("  required(*)")
      .matches(phoneRegExp, 'Phone number is not valid')
      .min(8, "phone number too short")
      .max(8, "phone number too long"),
  
  })

  export {loginValidationSchema , infoProfileValidationSchema , loginPhoneNumberValidation}