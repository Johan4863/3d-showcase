// ─────────────────────────────────────────────────────────────
//  Models shown on the site. One object per model.
//
//  src     – .glb file in /models
//  poster  – thumbnail in /thumbs
//
//  Export from Blender: File → Export → glTF 2.0 → Format: glTF Binary (.glb)
// ─────────────────────────────────────────────────────────────
// Only these models are shown on the site, in this order (best first).
// Add a file name to show a model, remove it to hide it. Files stay in the repo.
const SHOW = ["candle", "axe_sniper", "gold_1", "gold_6"];

const V = 10; // bump this (and models.js?v= in index.html) after updating models
const m = (title, category, file, year, description) => ({
  title, category, year, description, file,
  src: `models/${file}.glb?v=${V}`,
  poster: `thumbs/${file}.png?v=${V}`,
  tools: ["Blender"],
});

const ALL = [
  { ...m("Drip Candle", "Characters", "candle", 2026, "Rigged candle character with match-stick arms and an animated flame."),
    // rigged model: auto-fit frames it too close, so set the camera by hand
    orbit: "20deg 78deg 4.2m", target: "0m 0.45m 0m", maxOrbit: "auto auto 20m" },


  m("Axe Sniper",          "Guns",      "axe_sniper", 2026, "Rune-engraved sniper rifle with a double axe head on the barrel."),
  m("Stylised SMG",        "Guns",      "gun_1",      2026, "Compact SMG with a wooden foregrip and an olive stock."),

  m("Katana – White Feather", "Katanas", "katana_1", 2026, "Silver blade, feathered guard, red and gold wrap."),
  m("Katana – Shadow",        "Katanas", "katana_2", 2026, "Black blade with a purple crescent guard."),
  m("Katana – Crimson",       "Katanas", "katana_3", 2026, "Red blade with a jagged blood-leaf guard."),
  m("Katana – Frost",         "Katanas", "katana_4", 2026, "Ice-blue blade with a crystal guard."),
  m("Katana – Jade",          "Katanas", "katana_5", 2026, "Green blade with a leaf guard and wooden tsuba."),


  m("Crystal Pendant",    "Jewellery", "gold_1", 2026,  "Glowing crystal in a gold cage on a chain."),
  m("Rune Stone Necklace","Jewellery", "gold_2", 2026,  "Dark stone with a carved rune on a rope cord."),
  m("Leaf Medallion",     "Jewellery", "gold_3", 2026, "Wooden medallion with a carved leaf and vines."),
  m("Dove Ring",          "Jewellery", "gold_5", 2026, "Rough stone band with a small dove."),
  m("Ember Ring",         "Jewellery", "gold_6", 2026, "Gold ring with a red lightning crystal."),
];

window.MODELS = SHOW.map(f => ALL.find(x => x.file === f)).filter(Boolean);
