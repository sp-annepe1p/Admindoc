// Ajoute au projet Android les autorisations utilisées par AdminDoc (position GPS, appareil photo).
const fs = require('fs');
const f = 'android/app/src/main/AndroidManifest.xml';
let x = fs.readFileSync(f, 'utf8');
const add = [
  '<uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />',
  '<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />',
  '<uses-permission android:name="android.permission.CAMERA" />',
  '<uses-feature android:name="android.hardware.location.gps" android:required="false" />',
  '<uses-feature android:name="android.hardware.camera" android:required="false" />'
].filter(l => !x.includes(l));
if (add.length) x = x.replace('<application', add.join('\n    ') + '\n\n    <application');
fs.writeFileSync(f, x);
console.log('Autorisations Android ajoutées :', add.length);
