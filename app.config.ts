const GOOGLE_API_KEY = process.env.EXPO_PUBLIC_GOOGLE_API_KEY
  ? process.env.EXPO_PUBLIC_GOOGLE_API_KEY
  : "AIzaSyDQdZ3NJ_ScT4WsJG00f1drRUksu062db4";

const bundleDev = "com.imaxeam43.pizzaieClientDev";

module.exports = {
  expo: {
    jsEngine: "jsc",
    name: "pizzaïe",
    slug: "pizza-app-mobile-client",
    version: "1.0.0",
    orientation: "portrait",
    icon: "./assets/LogoApp.png",
    scheme: "pizzaie",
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
    assetBundlePatterns: ["**/*"],
    ios: {
      jsEngine: "jsc",
      supportsTablet: true,
      bundleIdentifier: "com.imaxeam.pizzaieclient",
      googleServicesFile: "./GoogleService-Info.plist",
      infoPlist: {
        NSLocationWhenInUseUsageDescription:
          "This app needs access to your location to provide better service.",
        NSLocationAlwaysAndWhenInUseUsageDescription:
          "This app needs access to your location even when it's running in the background to provide location-based services.",
      },
    },
    android: {
      jsEngine: "jsc",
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
      config: {
        googleMaps: {
          apiKey: GOOGLE_API_KEY,
        },
      },
      androidStatusBar: {
        backgroundColor: "transparent",
        translucent: true,
      },
    },
    web: {
      favicon: "./assets/favicon.png",
    },
    plugins: [
      [
        "expo-build-properties",
        {
          android: {
            usesCleartextTraffic: true,
            // Add the Material Components library to the dependencies
            extraDependencies: [
              {
                group: "com.google.android.material",
                name: "material",
                version: "1.12.0", // Replace with your desired version
              },
            ],
            // Set the theme in styles.xml
            styles: {
              "Theme.MyApp": {
                parent: "Theme.MaterialComponents.DayNight",
              },
            },
          },
        },
      ],
    ],
    extra: {
      eas: {
        projectId: "c7266cfc-4cb3-4fdf-ad13-af62fe2ba4b3",
      },
    },
    updates: {
      enabled: true,
      checkAutomatically: "ON_LOAD",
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
    [
      "@stripe/stripe-react-native",
      {
        merchantIdentifier: "xxx",
        enableGooglePay: true,
      },
    ],
  ],
};
