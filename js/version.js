// version.js — which version of The Brawnforge this is.
//
// After each release, set releasedOn to that day. The app then counts
// 14 days (freezeDays) and shows "Update window open" in Settings.
// whatsNew is shown once, the first time the new version opens.
// Whenever version changes, bump CACHE_NAME in sw.js too, or the phone
// keeps running the old copy.

const APP = {
  name: 'The Brawnforge',
  version: '0.6',       // sw.js: brawnforge-v11
  releasedOn: '2026-11-03', // kept from v0.2 on purpose: the Oath (v0.3) and The Bend (v0.4) skipped the freeze and don't restart it. Freeze ends 2026-11-17. Scan to claim (v0.5) and Form cards (v0.6) skipped it too.
  freezeDays: 14,
  whatsNew: 'Form cards: every Strength A and B move has a How to do it button. It shows the setup, three cues, the most common mistake, where you should feel it, and a free demo video. Each card opens on its own the first time you do that move.',
};
