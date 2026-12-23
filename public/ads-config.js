/* Ad settings for the Android app. The IDs below are Google's public TEST IDs: they show
   sample ads and earn nothing. Swap in your own from https://apps.admob.com, set testing to
   false for the version you release to everyone, then run "npm run setup" in android-app. */
self.ADS = {
  testing: true,
  appId: 'ca-app-pub-3940256099942544~3347511713',
  hintAd: 'ca-app-pub-3940256099942544/5224354917',
  betweenAd: 'ca-app-pub-3940256099942544/1033173712',
  every: 5,            /* a full-screen ad after this many solved levels */
  skipFirst: 10,       /* none until this many levels are solved in total */
  minGapSeconds: 120,  /* and never sooner than this after any other ad */
  rating: 'General'    /* General, ParentalGuidance, Teen or MatureAudience */
};
