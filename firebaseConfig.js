import { initializeApp } from "firebase/app";

// Optionally import the services that you want to use
// import {...} from "firebase/auth";
// import {...} from "firebase/database";
// import {...} from "firebase/firestore";
// import {...} from "firebase/functions";
// import {...} from "firebase/storage";

// Initialize Firebase
const firebaseConfig = {
  apiKey: "AIzaSyDkuuHHnjKSuIhTqZl9XM_4BQ9xZF-gTVE",

  authDomain: "pizzai-edbc9.firebaseapp.com",

  projectId: "pizzai-edbc9",

  storageBucket: "pizzai-edbc9.appspot.com",

  messagingSenderId: "383593695669",

  appId: "1:383593695669:web:1cd3e853a497b0145931fc",

  measurementId: "G-YRX2BBHVYP",
};

export const app = initializeApp(firebaseConfig);
// For more information on how to access Fire
