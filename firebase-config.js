// Firebase web app config for the TF Tournaments project.
// Firebase web config is intended for client-side use. Protect Firestore with Security Rules.
export const firebaseConfig = {
  apiKey: "AIzaSyAiCLd04tHlYSGOC-oCuJO0tWU3s-eLOzs",
  authDomain: "tf-tournaments.firebaseapp.com",
  projectId: "tf-tournaments",
  storageBucket: "tf-tournaments.firebasestorage.app",
  messagingSenderId: "678745046699",
  appId: "1:678745046699:web:aeb8ddba4c18667d5f41ee"
};

// Only this account sees the admin panel.
export const ADMIN_EMAIL = "manikkumarbadyal09@gmail.com";

// Customer support buttons. Empty values are hidden by the app.
export const CONTACT = {
  email: "tftournaments009@gmail.com",
  whatsapp: "https://whatsapp.com/channel/0029Vb9DicKJENy6mRfAH73T",
  instagram: "TF_TOURNAMENTS"
};

// Add the Web Push certificate key from Firebase Console > Project settings > Cloud Messaging.
// Keep empty until a real key is configured; "BD2KhiH2OIQL7UFy36GcEanRMI91Y7L-LuSwr9vFLfOVfikra01xWXrY3fUoagyeHq3Nfs0FqJPJnyYlXKLKht0" is not a valid VAPID key.
export const VAPID_KEY = "BD2KhiH2OIQL7UFy36GcEanRMI91Y7L-LuSwr9vFLfOVfikra01xWXrY3fUoagyeHq3Nfs0FqJPJnyYlXKLKht0";
