import firebase from "firebase";

const firebaseConfig = {
  // INSERT FIREBASE CONFIG HERE
};

let app;
if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
} else {
  app = firebase.app();
}

export const auth = firebase.auth();
export default firebase;