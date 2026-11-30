// STREAM BINGO - edit the squares here, save, then right-click the OBS browser source > Refresh.
// 25 squares, read left->right, top->bottom. Square 13 (the middle) is the free one.
// Squares = the mod's "Kefirsko's MK1 KL/FT5 Bingo" card (E:/Stream/Emotes/Kefirs_Bingo.png), put in 2026-11-28.
window.BINGO_CARD = {
  channel: "kefirsko",          // Twitch chat that is read (anonymous, read-only)
  title: "KL / FT5 BINGO",
  squares: [
    "I hate / love this game",  "Being punished for punishing", "I should stop doing this", "Random BS go!",        "Brotheeer 🐄",
    "*Downloads the opponent*", "I believe 💜",                  "MOTHER FATHER",            "Turn-based fighting game (lags)", "Stroker encounter",
    "NRS please / thank you NRS", "Struggling against meta like a true loyalist", "", "'Helping hand' / Scoop coming in clutch", "Shujinko doesn't come out / sells",
    "Why guess when you can react", "Elderly abuse",             "GGs my goat! 🐐",          "I respect this",        "Ahmed time-out",
    "Stream-hype meter buff",   "gasps / screams / covers face", "MK1 < MK11 rant",         "Salt-meter building",   "You've got access to the salty one ✨"
  ],
  freeImage: "shujinko-free.png",   // the meditating Shujinko from the mod's card
  free: 13,
  // what happens on a full line / blackout (one is picked at random and shown on screen)
  linePenalties: ["CHAT DECIDES"],   // penalties not picked yet (Kef 2026-11-30) - add real ones here later
  blackoutReward: "BLACKOUT! VIP week + 'Bingo Goblin' title",
  // first viewer who called a square gets this shown (mods give the points by hand, e.g. StreamElements !addpoints)
  catchPoints: 100
};
