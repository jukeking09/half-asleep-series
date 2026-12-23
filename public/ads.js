/* Ads for the Android app. On the website this file does nothing, and hints are free.
   Settings are in ads-config.js.
     Ads.reward()  a rewarded ad for a hint: 'earned', 'skipped' (closed early) or 'none' (no ad to show)
     Ads.due()     is it time for a full-screen ad between two levels?
     Ads.between() shows it, and always resolves so the game can go on                                  */
(() => {
  const C = self.Capacitor, K = self.ADS;
  if (!K || !C || !C.isNativePlatform || !C.isNativePlatform()) return;
  const A = C.Plugins && C.Plugins.AdMob;
  if (!A) return;

  const ad = id => ({ adId: id, isTesting: !!K.testing, immersiveMode: true });
  const limit = (p, ms) => Promise.race([p, new Promise((_, no) => setTimeout(() => no(new Error('timeout')), ms))]);
  const totalSolved = () => GAMES.reduce((sum, game) => sum + game.save.max, 0);
  let allowed = false, starting = null, hintReady = false, breakReady = false, sinceBreak = 0, lastAd = Date.now(), waiting = {}, onScreen = false;

  /* full-screen ads report back through events */
  const on = (name, f) => { try { const r = A.addListener(name, f); r && r.catch && r.catch(() => {}); } catch (e) {} };
  const tell = (kind, what) => { const f = waiting[kind]; if (f) { waiting[kind] = null; f(what); } };
  on('onRewardedVideoAdDismissed', () => tell('hint', 'closed'));
  on('onRewardedVideoAdFailedToShow', () => tell('hint', 'failed'));
  on('interstitialAdShowed', () => { onScreen = true; });
  on('interstitialAdDismissed', () => tell('break', 'closed'));
  on('interstitialAdFailedToShow', () => tell('break', 'failed'));

  const loadHint = async () => { hintReady = false; await A.prepareRewardVideoAd(ad(K.hintAd)); hintReady = true; };
  const loadBreak = async () => { breakReady = false; await A.prepareInterstitial(ad(K.betweenAd)); breakReady = true; };
  const quietly = f => f().catch(() => {});

  /* Google's consent form first (it only appears where the law asks for it), then the ads */
  const start = () => starting || (starting = (async () => {
    let c = await A.requestConsentInfo();
    if (c.status === 'REQUIRED' && c.isConsentFormAvailable) c = await A.showConsentForm();
    Ads.privacy = c.privacyOptionsRequirementStatus === 'REQUIRED';
    if (!c.canRequestAds) return;
    await A.initialize({ maxAdContentRating: K.rating || 'General' });
    allowed = true;
    quietly(loadHint); quietly(loadBreak);
  })().catch(() => { starting = null; })); /* for example offline: try again next time */

  self.Ads = {
    privacy: false,
    async reward() {
      if (!allowed) await limit(start(), 60000).catch(() => {});
      if (!allowed) return 'none';
      if (!hintReady) await limit(loadHint(), 10000).catch(() => {});
      if (!hintReady) return 'none';
      let earned = false, cancelled = false;
      const closed = new Promise(done => { waiting.hint = done; });
      A.setApplicationMuted && A.setApplicationMuted({ muted: mute }).catch(() => {});
      hintReady = false;
      const shown = A.showRewardVideoAd().then(() => { earned = true; }, e => { cancelled = e && e.code === 'REWARDED_AD_CANCELLED'; if (!cancelled) tell('hint', 'failed'); });
      const how = await closed;
      await Promise.race([shown, new Promise(r => setTimeout(r, 500))]);
      lastAd = Date.now();
      quietly(loadHint);
      return earned ? 'earned' : how === 'failed' ? 'none' : 'skipped';
    },
    due: () => allowed && breakReady && totalSolved() > K.skipFirst && sinceBreak >= K.every && Date.now() - lastAd >= K.minGapSeconds * 1000,
    async between() {
      const closed = new Promise(done => { waiting.break = done; });
      breakReady = false; sinceBreak = 0;
      A.setApplicationMuted && A.setApplicationMuted({ muted: mute }).catch(() => {});
      onScreen = false;
      A.showInterstitial().catch(() => tell('break', 'failed'));
      setTimeout(() => { if (!onScreen) tell('break', 'failed'); }, 8000); /* never leave the player stuck */
      await closed;
      lastAd = Date.now();
      quietly(loadBreak);
    },
    choices: () => A.showPrivacyOptionsForm().catch(() => {})
  };

  addEventListener('level-solved', () => { sinceBreak++; if (allowed && !breakReady && sinceBreak >= K.every - 1) quietly(loadBreak); });
  start();
})();
