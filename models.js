// ─────────────────────────────────────────────────────────────
//  Your models. Add one object per model.
//
//  src     – path to a .glb file (put it in the /models folder)
//  poster  – optional thumbnail image (put it in /thumbs)
//  The three entries below are PLACEHOLDERS that load sample
//  models from modelviewer.dev. Replace them with your own.
//
//  Export from Blender: File → Export → glTF 2.0 → Format: glTF Binary (.glb)
// ─────────────────────────────────────────────────────────────
window.MODELS = [
  {
    title: "Placeholder – Astronaut",
    category: "Characters",
    src: "https://modelviewer.dev/shared-assets/models/Astronaut.glb",
    poster: "",
    tris: "≈ 10k",
    tools: ["Blender"],
    description: "Placeholder model. Replace with your own .glb in models.js.",
    year: 2026,
  },
  {
    title: "Placeholder – Robot",
    category: "Characters",
    src: "https://modelviewer.dev/shared-assets/models/RobotExpressive.glb",
    poster: "",
    tris: "≈ 4k",
    tools: ["Blender", "Rigged", "Animated"],
    description: "Animated placeholder. Animations play automatically.",
    year: 2026,
  },
  {
    title: "Placeholder – Factory machine",
    category: "Machinery",
    src: "https://modelviewer.dev/shared-assets/models/Horse.glb",
    poster: "",
    tris: "–",
    tools: ["Blender", "ArmorPaint"],
    description: "Slot for a model from factory_machines.blend.",
    year: 2026,
  },
];
