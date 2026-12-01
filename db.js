
// ======================================
// HOCHZEITSDATEN
// ======================================

const weddingData = {
    brautPaarName: "Marc & Julia",
    begruessung: "Wir sagen ja ",
    datum: "16 August 2027",
};

const weddingSchedule = [
    { time: "14:00", event: "Sektempfang" },
    { time: "15:00", event: "Trauung" },
    { time: "16:00", event: "Kaffe & Kuchen" },
    { time: "18:00", event: "Abendessen" },
];


// ======================================
// FIREBASE KONFIGURATION
// ======================================

const firebaseConfig = {
    apiKey: "AIzaSyAZUjje-NUSsGW-g6l3HcSzJVIkeYd8wWs",
    authDomain: "julia-f71bf.firebaseapp.com",
    databaseURL: "https://julia-f71bf-default-rtdb.europe-west1.firebasedatabase.app",
    projectId: "julia-f71bf",
    storageBucket: "julia-f71bf.firebasestorage.app",
    messagingSenderId: "319267248897",
    appId: "1:319267248897:web:25dc0b40d0a8b9cf825900"
};


// ======================================
// RECAPTCHA ENTERPRISE KONFIGURATION
// ======================================

// Öffentlicher Website-Schlüssel von Google

const recaptchaSiteKey =
    "6Lf09zMuAAAAAAuS6nUREnSpHksiKZjaj7McRrqa";


// ======================================
// FIREBASE INITIALISIEREN
// ======================================

window.firebaseReady = (async function () {

    const version = "13.3.0";
    const base = `https://www.gstatic.com/firebasejs/${version}`;


    // ==================================
    // FIREBASE MODULE LADEN
    // ==================================

    const { initializeApp } =
        await import(`${base}/firebase-app.js`);

    const {
        initializeAppCheck,
        ReCaptchaEnterpriseProvider,
        getToken
    } = await import(`${base}/firebase-app-check.js`);


    // ==================================
    // FIREBASE APP ERSTELLEN
    // ==================================

    const app = initializeApp(firebaseConfig);


    // ==================================
    // FIREBASE APP CHECK AKTIVIEREN
    // ==================================

    const appCheck = initializeAppCheck(app, {

        provider: new ReCaptchaEnterpriseProvider(
            recaptchaSiteKey
        ),

        isTokenAutoRefreshEnabled: true

    });


    // ==================================
    // FIREBASE DATENBANK
    // ==================================

    const {
        getDatabase,
        ref,
        push,
        get,
        update,
        serverTimestamp
    } = await import(`${base}/firebase-database.js`);


    // ==================================
    // FIREBASE AUTHENTIFIZIERUNG
    // ==================================

    const {
        getAuth,
        onAuthStateChanged,
        signInAnonymously,
        signInWithEmailAndPassword,
        signOut
    } = await import(`${base}/firebase-auth.js`);


    // ==================================
    // APP UND DIENSTE ERSTELLEN
    // ==================================

    const database = getDatabase(app);
    const auth = getAuth(app);


    // ==================================
    // AUTHENTIFIZIERUNG PRÜFEN
    // ==================================

    const user = await new Promise((resolve, reject) => {

        const unsubscribe = onAuthStateChanged(auth, async user => {

            unsubscribe();

            if (user) {
                resolve(user);
                return;
            }

            try {

                const result = await signInAnonymously(auth);

                resolve(result.user);

            } catch (error) {

                reject(error);

            }
        });
    });


    console.log("Firebase erfolgreich verbunden!");
    console.log("Firebase App Check initialisiert!");
    console.log("Angemeldeter Benutzer:", user.uid);


    // ==================================
    // FIREBASE FUNKTIONEN BEREITSTELLEN
    // ==================================

    return {
        app,
        appCheck,
        database,
        auth,

        ref,
        push,
        get,
        update,
        serverTimestamp,

        getToken,

        onAuthStateChanged,
        signInWithEmailAndPassword,
        signOut
    };

})();
