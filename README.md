# Half asleep, Thirsty, Last match

Three wordless puzzle games, 40 levels each. Plain HTML, CSS and JavaScript: no build step, no server, no outside libraries.

| Folder | What it is |
|---|---|
| `public/` | The website. This is what Render serves and what the Android app packs inside itself |
| `render.yaml` | Tells Render how to deploy it |
| `android-app/` | Turns `public/` into an Android app with ads (Capacitor) |
| `store/` | Google Play icons, banner and 8 phone screenshots |

Pages in `public/`:

- `/` all three games
- `/half-asleep`, `/thirsty`, `/last-match` one game each
- `/privacy` privacy policy

Jump to a level while testing: `#level-12`, `#thirsty-12`, `#match-12`. On a single-game page, use that game's word.

Solutions are in the comment above each level in `eye.js`, `plant.js` and `candle.js`. Anyone who opens the source can read them, so delete those comments if you mind.

Hints are in `public/hints.js`: a nudge, the solution, and for 91 levels a guide that marks each move on screen. The light bulb opens them. On the website they are free. In the Android app each one is unlocked by watching an ad, or free when no ad is available.

## 1. Fill in two things first

1. `public/privacy.html`: replace `EDIT-DATE` and `EDIT-YOUR-EMAIL`, and check that every line is true for your release.
2. `android-app/capacitor.config.json`: replace `com.yourname.halfasleep` with your own ID. It can never change after your first upload to Google Play.

## 2. Put it on Render

1. Create a GitHub repo and push this whole folder.
2. In Render choose **New > Blueprint**, pick the repo and apply. Render reads `render.yaml`.
   - By hand instead: **New > Static Site**, build command `echo ok`, publish directory `public`. The short addresses without `.html` then need the rewrites from `render.yaml`.
3. Open the address Render gives you. Every push deploys again.

This copy is set up for testing with friends: `render.yaml` gives the site a hard-to-guess name and tells search engines to skip it. That is an unlisted link, not a lock, so anyone who has it can play. For the public launch, change `name` and delete the `X-Robots-Tag` header.

When you change files, also change `VERSION` in `public/sw.js`, so offline copies update.

Static sites are free on Render, but the Hobby plan includes 5 GB of traffic a month for the whole workspace, shared with your other projects, and extra traffic is billed. A first visit downloads roughly 0.1 MB, so 5 GB is tens of thousands of first visits.

## 3. Build the Android app

You need Node.js 24 or newer and a current Android Studio.

```
cd android-app
npm install
npm run setup
npm run open
```

`npm run setup` creates the Android project, copies the game in, and sets the AdMob app ID and the app icon. It ends with a list of anything you still have to change. Run it again after any change in `public/`.

In Android Studio:

1. Press Run and play on a real phone. Check the sound, the edges of the screen, the back button, and both kinds of ad. Test ads carry a "Test Ad" label.
2. **Build > Generate Signed App Bundle**. Create a key and back it up somewhere safe, along with its passwords.
3. The result is an `.aab` file. That is what you upload. Raise `versionCode` in `android/app/build.gradle` for every new upload.

To ship one game on its own: copy the project, make `public/index.html` a copy of `thirsty.html` (or another), and give it its own app ID, name and icons.

## 4. Get it onto Google Play

1. Create a Play Console account: US$25 once, age 18 or over, with ID checks and a check that you have an Android phone.
2. Create the app and fill in the forms:
   - Privacy policy: your Render address followed by `/privacy`
   - Ads: yes
   - Advertising ID: yes, for advertising
   - Data safety: the games collect nothing themselves, but Google's ad software collects and shares IP address, app interactions, diagnostics and device identifiers. Use Google's own list, linked at the end, and answer for your exact release
   - Content rating questionnaire and target age. Choose 13 and over: including younger children brings much stricter rules for ads
3. Store listing: use the files in `store/`.
4. Upload the `.aab` to **closed testing**. Internal and open testing do not count for the next step.
5. New personal accounts need at least 12 testers who stay opted in for 14 days in a row. Invite 15 to 20, because some will drop out.
6. Then apply for production access. Google asks what you tested and changed, so keep notes of the feedback.

Google requires new apps to target Android 16 (API 36) or newer. The project that Capacitor 9.2 creates targets API 37.

## 5. Turn on real ads

The app comes set to Google's test ads, which earn nothing. Keep them through development and closed testing: real ads tapped by you or your testers count as invalid traffic and can get your AdMob account flagged.

1. Create an AdMob account, fill in your payment details and add the app.
2. In AdMob create two ad units: one **Rewarded** and one **Interstitial**.
3. In AdMob, under Privacy & messaging, create the European consent message. The app shows it only where it is needed.
4. Put the app ID (with a `~`) and the two ad unit IDs (with a `/`) into `public/ads-config.js`, and set `testing: false`.
5. Run `npm run setup`. It also writes `public/app-ads.txt`. Push that to Render, and enter your Render address as the developer website in your Play listing. A custom domain is the safer choice if AdMob does not find the file.
6. Once the app is live, link it to its Play listing in AdMob. AdMob reviews it before ads serve fully.

What players see, all adjustable in `public/ads-config.js`:

- **Hint ads:** only after tapping the bulb and then "Watch an ad". Closing the ad early keeps the hint locked.
- **Full-screen ads:** between levels, after every 5 solved, none in the first 10, and at least 2 minutes after any other ad.

A "remove ads" purchase is not included. It needs Google Play Billing.

The games also send an event after every solved level, for statistics:

```js
addEventListener('level-solved', e => console.log(e.detail)); // {game: 'eye', level: 12}
```

## Rules checked in December 2026

- Testing: https://support.google.com/googleplay/android-developer/answer/14151465
- Account and fee: https://support.google.com/googleplay/android-developer/answer/6112435
- API level: https://support.google.com/googleplay/android-developer/answer/11926878
- Google's share: https://support.google.com/googleplay/android-developer/answer/112622
- AdMob payouts: https://support.google.com/admob/answer/2772208
- AdMob setup: https://support.google.com/admob/answer/15948559
- Test ads: https://developers.google.com/admob/android/test-ads
- app-ads.txt: https://support.google.com/admob/answer/9363762
- What the ad software collects: https://developers.google.com/admob/android/play-data-disclosure
- Rewarded ad rules: https://support.google.com/admob/answer/7313578
- Render traffic: https://render.com/docs/outbound-bandwidth
- Android tools: https://capacitorjs.com/docs/getting-started/environment-setup
