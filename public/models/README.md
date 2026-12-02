# Models

The viewer renders a procedural stand-in until a real model is dropped here.

## Swap in a real GLB

1. Export the object as `.glb`, Y-up, origin at the base centre, real-world scale in metres.
   Keep it under about 8 MB; Draco-compress if it is larger.
2. Name the file after the product slug:
   `public/models/ayana-diya.glb`
3. In `src/data/db/products.ts`, set the fixture's `model` and leave `procedural` as the
   fallback kind:

```ts
build({
  ...
  slug: 'ayana-diya',
  model: '/models/ayana-diya.glb',
  procedural: 'diya',
})
```

4. Reload. `ModelSlot` uses `useGLTF` when `model` is set and `ProceduralObject` when it is
   `null`. The poster fallback, the plinth and the flame light all still apply.

## Constraints

- One object per GLB, centred, standing upright on Y = 0. The viewer never shows the object
  from below: the orbit is clamped to 20°–95° polar.
- Do not include a deity's face in a placeholder model. Procedural forms are abstract and
  faceless by design; real models are the client's own artwork and their responsibility.
- Textures: 1K–2K is enough for the sizes on screen. No remote HDRI is loaded; lighting comes
  from the flame point light, a key/fill pair and drei `Lightformer` cards.
- If a model fails to load, the browser console shows the GLTF error and the viewer keeps the
  last poster. Check `playwright-cli console` after navigating away and back: repeated
  geometry warnings mean a model is being re-loaded, not cached.
