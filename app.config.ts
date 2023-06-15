import "dotenv/config";

const SERVER_URL = process.env.SERVER_URL
  ? process.env.SERVER_URL
  : "http://192.168.1.96:3001";

const SOCKET_URL = process.env.SOCKET_URL
  ? process.env.SOCKET_URL
  : "http://192.168.1.96:5000/Client";

const ENV_MODE = process.env.ENV_MODE ? process.env.ENV_MODE : "DEV";

const PHONE_NUMBER = process.env.PHONE_NUMBER
  ? process.env.PHONE_NUMBER
  : "58621294";

const ACCOUNT_STATUS = process.env.ACCOUNT_STATUS
  ? process.env.ACCOUNT_STATUS
  : "Verified";

const GOOGLE_API_KEY = process.env.GOOGLE_API_KEY
  ? process.env.GOOGLE_API_KEY
  : "AIzaSyDQdZ3NJ_ScT4WsJG00f1drRUksu062db4";

const TOKEN = process.env.TOKEN
  ? process.env.TOKEN
  : "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJwaG9uZU51bWJlciI6IjU4NjIxMjk0IiwiU3RhdHVzIjoiVmFsaWQiLCJpYXQiOjE2NzkzMTExMTQsImV4cCI6MzMyMDUzNTM1MTR9.pCuc5yOOzH1RuX1BBjr5FUfKW7T2BKJI4DsLdWbMiSA";

const PUBLIC_KEY = process.env.PUBLIC_KEY
  ? process.env.PUBLIC_KEY
  : "MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEA2ZpR6sDUnrxaU0Zxf9zkWftT5x0J4g9S9HJB2/C8tocbmMqx2EPi3Tp9USCrXi4Kga3PIL/6kmaB7mujLrARaibyoQxJ3nARGpL1os2aQNKgH0By+N+sVBYfBU8JglL1x7RQYZlZNSaQfaMASJdE+Z1KW7MIxymiI2GSBiZaPdstoI7K8sBTlL+6BmzKlnxcaz359aS+YvruTipHL/M+RRyXQISju+//H3ieeTXMh094wQk/pUODAUYJp2SHEzfSViFvWgaigrVy2q7udZEWtU69PM1rSBUsq2aAHVZCtzrip4u3qDxviboMdGcT3s+tKp4u2Y/HBOg3ocngp1PB9wIDAQAB";

const PRIVATE_KEY = process.env.PRIVATE_KEY
  ? process.env.PRIVATE_KEY
  : "MIIEvgIBADANBgkqhkiG9w0BAQEFAASCBKgwggSkAgEAAoIBAQDZmlHqwNSevFpTRnF/3ORZ+1PnHQniD1L0ckHb8Ly2hxuYyrHYQ+LdOn1RIKteLgqBrc8gv/qSZoHua6MusBFqJvKhDEnecBEakvWizZpA0qAfQHL436xUFh8FTwmCUvXHtFBhmVk1JpB9owBIl0T5nUpbswjHKaIjYZIGJlo92y2gjsrywFOUv7oGbMqWfFxrPfn1pL5i+u5OKkcv8z5FHJdAhKO77/8feJ55NcyHT3jBCT+lQ4MBRgmnZIcTN9JWIW9aBqKCtXLaru51kRa1Tr08zWtIFSyrZoAdVkK3OuKni7eoPG+Jugx0ZxPez60qni7Zj8cE6DehyeCnU8H3AgMBAAECggEBAJNpXKconKEwPgx+AzO4g6WFgjBl1qUi9nKM2JrTujP40TQv1E0KqCxwjCaieBUkIY/6HAA2rdvxv4Gxv2lIc3OzENkTBxO+XYfgGLGCkUXqqfih44E/nXGVTsx835c+9iuktnN3vBwqlOXXv8BtYZer+4yle4PYa3OGjLLH1ohhq/20iCzTn2352enTpWzXxvez34hhhKooOeZF3L3zDFI5fT1w68rQ8+E29RnE10L2nOcn7D/8ufRoc4bDDB953aXCZSx69dEwvb0sR2F2FvwK7sROvN/OofAYxPCBMz2CRgeY3+sZRQZQfFc6K6JnWnS6Dpg/gkIqpKM6DTjtgUkCgYEA7AXaVL6y+Ix0Vss5llckLA4YmgUdS2g+FKnmmA71SutuAIBwe/ANsr0rj8+EdN4zA6W7tzpM0gYh0Sgtv+DFEAZNrrIIrh3TbE6bC5Xingw/piF4QwmEQoVYZGKepOzs+BMD7tUshhHXAaMIwAsF7YO7z5n4o4yF4qQxZY8dXeUCgYEA7AVXWENtCCzQ0S0n/Mqf8ydBpRX5Zk6rpMTWuguYUg7PPuXG5LVumisgJ4cxtVmnfePMgc33+j65aKeV1XccmbVurZIqlT7xtEO/NnqOyKLd17ZXXs/pHvlVoan+ndOXNmxVyH18Ta+9nbrHjI6j8lAYS5h4JH4jqSjxDVptQqsCgYEAynYy1aNILwF9Ar8NxTM3KjtlSym7+WWQa3VbA3FBZWUTVYbX9tjzRzIS3igq/X1l0Wkn34M5RqhP9fU7WW9cW+SsWoEKBSI8rJm5UnTekqj7KG1plkfhlpaAPoyCfgNnO15Eb2mZ6d//yb2q0eIi0Z3BS9JOgS0X5FTosq/ThykCgYBPZDiOUxfxAQo44qSpzwrgwtq9Clg7RslMAn5sVIwnRh4GfUpbEoCi0VDemwZoh0DlAuR+4WbBwamif4TSKl/vgG07a4hxbZvmVEeUrsMq0EYpUoevN+al6Z8ZY1Jnio4521U7vKI8i5oP3Y1URYL2dmTFwQLg26FpPIFhSYKpQwKBgGLoiq6w+sX8OVpIZxOBVFkynI4qRANc7oTyzoXJrii9BnEul46FQnTPtys3CeCrj5APTiDE+2zc4GsI0db57gg+1gd5lod1UaT4YdMOpzFVJ37KduGe3uKIuZKYCr6O65LpYZHFw4Cb3DszmjDGIYgIx7Hc3VA2hYqogEk//YKO";
const IS_COMPLETED = true;
const appConfig = {
  expo: {
    name: "pizzaïe",
    slug: "pizza-app-mobile-client",
    version: "1.0.0",
    orientation: "portrait",
    icon: "./assets/runner-icon-andriod.png",
    userInterfaceStyle: "light",
    splash: {
      image: "./assets/BackgroundImage.png",
      resizeMode: "cover",
      backgroundColor: "#ffffff",
      android: {
        image: "./assets/BackgroundImage.png",
        resizeMode: "cover",
        backgroundColor: "#ffffff",
      },
      ios: {
        image: "./assets/BackgroundImage.png",
        resizeMode: "contain",
        backgroundColor: "#ffffff",
      },
    },
    updates: {
      fallbackToCacheTimeout: 0,
    },
    assetBundlePatterns: ["**/*"],
    ios: {
      supportsTablet: true,
      icon: "./assets/LogoAppIos.png",
    },
    android: {
      adaptiveIcon: {
        foregroundImage: "./assets/LogoApp.png",
        resizeMode: "contain",
        backgroundColor: "#FFFFFF",
      },
      icon: "./assets/LogoApp.png",
      foregroundImage: "./assets/LogoApp.png",
      backgroundColor: "#FFFFFF",
      resizeMode: "contain",
      package: "com.imaxeam01.pizzaappmobileclient",
      useNextNotificationsApi: true,
      softwareKeyboardLayoutMode: "pan",
      permissions: [
        "ACCESS_FINE_LOCATION",
        "ACCESS_COARSE_LOCATION",
        "USE_BIOMETRIC",
        "USE_FINGERPRINT",
        "CAMERA",
        "RECORD_AUDIO",
        "ACCESS_MEDIA_LOCATION",
        "READ_EXTERNAL_STORAGE",
        "WRITE_EXTERNAL_STORAGE",
      ],
      googleServicesFile: "./google-services.json",
    },
    web: {
      favicon: "./assets/favicon.png",
    },
    extra: {
      eas: {
        projectId: "c7266cfc-4cb3-4fdf-ad13-af62fe2ba4b3",
      },
      SERVER_URL,
      SOCKET_URL,
      ENV_MODE,
      PHONE_NUMBER,
      ACCOUNT_STATUS,
      TOKEN,
      PUBLIC_KEY,
      PRIVATE_KEY,
      GOOGLE_API_KEY,
      IS_COMPLETED
    },
  },
  name: "pizzaïe",
  plugins: [
    [
      "expo-notifications",
      {
        icon: "./assets/LogoApp.png",
        color: "#ffffff",
        sounds: [
          "./assets/sound/mixkit-happy.wav",
          "./assets/sound/mixkit-happy.wav",
        ],
      },
    ],
    ["expo-community-flipper"],
    ["@react-native-community/blur"],
    ["react-native-localize"],
    ["react-native-otp-verify"],
  ],
};

export default appConfig;
