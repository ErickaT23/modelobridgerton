/* Conexión a Firebase de Two Design (misma base que el admin y el panel).
   PARA CADA EVENTO cambia: defaultEventId (único por evento) y pareja (aquí: nombre de la quinceañera y fecha).
   La clave de la familia se crea desde el admin (Panel → Clave de la familia → Generar). */
const firebaseConfig = {
  apiKey: "AIzaSyAqOZQ5YFOdhL6dblHI5wIx10m6n4xt2Fg",
  authDomain: "buenosdeseos-twodesign.firebaseapp.com",
  databaseURL: "https://buenosdeseos-twodesign-default-rtdb.firebaseio.com",
  projectId: "buenosdeseos-twodesign",
  storageBucket: "buenosdeseos-twodesign.firebasestorage.app",
  messagingSenderId: "577908051871",
  appId: "1:577908051871:web:27fbd4e06b3d18da14b7aa"
};

const config = {
  event: {
    defaultEventId: "isabellasofiaxv2027",
    databaseURL: "https://buenosdeseos-twodesign-default-rtdb.firebaseio.com",
    eventIdParam: "eventId",
    legacyFallback: { read: false, write: false, subscribe: false }
  },
  panel: {
    /* Huella de la clave de respaldo de esta carpeta (solo se usa si no se ha creado una clave desde el admin) */
    claveHash: "a858654460779576197a3c6789a1f1da27a7bc4e4e91f9d1a8da5971c027512e"
  },
  /* "pareja" es el nombre interno del campo; en este modelo guarda a la quinceañera */
  pareja: {
    nombres: "Isabella Sofía",
    fecha: "16-10-2027",
    fechaVisible: "16.10.2027"
  }
};

window.config = config;
window.firebaseConfig = firebaseConfig;
