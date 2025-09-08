// FIX: The Firebase compat scripts, when loaded as modules via the import map,
// act like classic scripts by creating a global `firebase` object on the `window`.
// Importing them for their side-effects is the correct approach. We then grab
// the `firebase` object from the window to use it. This resolves the cyclical
// errors related to module exports (`no default export`) and property patching
// (`cannot read property 'database'`).
import 'firebase/compat/app';
import 'firebase/compat/database';

// Cast window to any to access the firebase property attached by the scripts.
const firebase = (window as any).firebase;

const firebaseConfig = {
    apiKey: "AIzaSyBo41yfxA-XuM4nF4ISYW2_B5qTSW45AtY",
    authDomain: "vending-31018.firebaseapp.com",
    databaseURL: "https://vending-31018-default-rtdb.firebaseio.com",
    projectId: "vending-31018",
    storageBucket: "vending-31018.appspot.com",
    messagingSenderId: "538188463039",
    appId: "1:538188463039:web:bcd57f6cbe2319301f3f0a"
};

// Initialize Firebase using the global object.
if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}

// The `database` method is now available on the global `firebase` object.
export const database = firebase.database();