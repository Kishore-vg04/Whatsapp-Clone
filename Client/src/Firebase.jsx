import {initializeApp} from "firebase/app";
import {getAuth,GoogleAuthProvider} from "firebase/auth";


const firebaseConfig = {
  apiKey: "AIzaSyBF4yJTYhn2SolOwzhSdHpW_8zRdNlD9Gc",
  authDomain: "mern-whatsapp-7aebd.firebaseapp.com",
  projectId: "mern-whatsapp-7aebd",
  storageBucket: "mern-whatsapp-7aebd.firebasestorage.app",
  messagingSenderId: "328998293426",
  appId: "1:328998293426:web:c22f64e3ad742f8a289eab"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export {app,auth,provider};