// ─────────────────────────────────────────────────────────────
//  Models shown on the site. One object per model.
//
//  src     – .glb file in /models
//  poster  – thumbnail in /thumbs
//
//  Export from Blender: File → Export → glTF 2.0 → Format: glTF Binary (.glb)
// ─────────────────────────────────────────────────────────────
const V = 4; // bump this after updating models so browsers fetch fresh files
const m = (title, category, file, tris, description) => ({
  title, category, tris, description,
  src: `models/${file}.glb?v=${V}`,
  poster: `thumbs/${file}.png?v=${V}`,
  tools: ["Blender"],
});

window.MODELS = [
  m("Axe Sniper",          "Guns",      "axe_sniper", "4.4k", "Rune-engraved sniper rifle with a double axe head on the barrel."),
  m("Stylised SMG",        "Guns",      "gun_1",      "3.8k", "Compact SMG with a wooden foregrip and an olive stock."),

  m("Katana – White Feather", "Katanas", "katana_1", "6.9k", "Silver blade, feathered guard, red and gold wrap."),
  m("Katana – Shadow",        "Katanas", "katana_2", "0.8k", "Black blade with a purple crescent guard."),
  m("Katana – Crimson",       "Katanas", "katana_3", "1.2k", "Red blade with a jagged blood-leaf guard."),
  m("Katana – Frost",         "Katanas", "katana_4", "1.6k", "Ice-blue blade with a crystal guard."),
  m("Katana – Jade",          "Katanas", "katana_5", "1.9k", "Green blade with a leaf guard and wooden tsuba."),


  m("Crystal Pendant",    "Jewellery", "gold_1", "69k",  "Glowing crystal in a gold cage on a chain."),
  m("Rune Stone Necklace","Jewellery", "gold_2", "27k",  "Dark stone with a carved rune on a rope cord."),
  m("Leaf Medallion",     "Jewellery", "gold_3", "3.1k", "Wooden medallion with a carved leaf and vines."),
  m("Dove Ring",          "Jewellery", "gold_5", "0.8k", "Rough stone band with a small dove."),
  m("Ember Ring",         "Jewellery", "gold_6", "0.5k", "Gold ring with a red lightning crystal."),
];
