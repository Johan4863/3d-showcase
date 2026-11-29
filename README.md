# 3D Showcase

Interactive gallery of my Blender models. Live: https://johan4863.github.io/3d-showcase/

## Add a model

1. In Blender: **File → Export → glTF 2.0**, Format **glTF Binary (.glb)**, tick *Apply Modifiers*.
2. Put the `.glb` in `models/` (keep files under ~25 MB; GitHub rejects files over 100 MB).
3. Optional: render a square thumbnail into `thumbs/`.
4. Add an entry to `models.js`:

```js
{
  title: "Lathe",
  category: "Machinery",
  src: "models/lathe.glb",
  poster: "thumbs/lathe.jpg",
  tris: "12k",
  tools: ["Blender", "ArmorPaint"],
  description: "Factory lathe, PBR textures.",
  year: 2026,
},
```

Built with [`<model-viewer>`](https://modelviewer.dev/).
