// Creates or updates the Android project: copies the game in, sets the AdMob app ID and the app icon.
// Run "npm run setup" the first time, and again whenever anything in ../public changes.
import { execSync } from 'node:child_process';
import { cpSync, existsSync, readFileSync, writeFileSync } from 'node:fs';
import vm from 'node:vm';

const box = { self: {} };
vm.runInNewContext(readFileSync('../public/ads-config.js', 'utf8'), box);
const ads = box.self.ADS;
const config = JSON.parse(readFileSync('capacitor.config.json', 'utf8'));
const TEST = 'ca-app-pub-3940256099942544';
const notes = [];

if (!/^ca-app-pub-\d{16}~\d{10}$/.test(ads.appId)) throw new Error('appId in public/ads-config.js should look like ca-app-pub-0000000000000000~0000000000 (with a ~)');
for (const k of ['hintAd', 'betweenAd']) if (!/^ca-app-pub-\d{16}\/\d{10}$/.test(ads[k])) throw new Error(k + ' in public/ads-config.js should look like ca-app-pub-0000000000000000/0000000000 (with a /)');

// app-ads.txt tells advertisers the ads in your app are really yours. It is served by your website.
if (!ads.appId.startsWith(TEST)) {
  writeFileSync('../public/app-ads.txt', `google.com, ${ads.appId.match(/pub-\d{16}/)[0]}, DIRECT, f08c47fec0942fa0\n`);
  notes.push('Wrote public/app-ads.txt. Push it to Render so AdMob can find it.');
}

execSync(existsSync('android') ? 'npx cap sync android' : 'npx cap add android', { stdio: 'inherit' });

const main = 'android/app/src/main/';
let strings = readFileSync(main + 'res/values/strings.xml', 'utf8').replace(/\s*<string name="admob_app_id">.*?<\/string>/, '');
strings = strings.replace('</resources>', `    <string name="admob_app_id">${ads.appId}</string>\n</resources>`);
writeFileSync(main + 'res/values/strings.xml', strings);

let manifest = readFileSync(main + 'AndroidManifest.xml', 'utf8');
if (!manifest.includes('com.google.android.gms.ads.APPLICATION_ID')) {
  manifest = manifest.replace('</application>', `    <meta-data\n            android:name="com.google.android.gms.ads.APPLICATION_ID"\n            android:value="@string/admob_app_id" />\n    </application>`);
  writeFileSync(main + 'AndroidManifest.xml', manifest);
}
cpSync('icons', main + 'res', { recursive: true });

if (ads.testing || ads.appId.startsWith(TEST)) notes.push('Ads are in TEST mode. They earn nothing until you put your own IDs in public/ads-config.js and set testing to false.');
if (config.appId.includes('yourname')) notes.push('Change appId in capacitor.config.json before you upload anything, then delete the android folder and run setup again.');
if (/EDIT-/.test(readFileSync('../public/privacy.html', 'utf8'))) notes.push('Fill in the date and email in public/privacy.html.');
console.log('\nDone. Next: npx cap open android\n' + notes.map(n => ' - ' + n).join('\n'));
