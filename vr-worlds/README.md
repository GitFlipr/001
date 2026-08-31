# VR Worlds

Three explorable WebXR worlds built with React Three Fiber, `@react-three/xr` v6
and `@react-three/drei`. Works in a headset browser (Quest, Vive, Index, etc.)
and falls back to keyboard + mouse on desktop.

| World         | What's in it                                                             |
| ------------- | ------------------------------------------------------------------------ |
| Aurora Valley | Night valley, star field, drifting aurora curtains, grabbable light orbs |
| Neon Grid     | Synthwave plain, pulsing pillars, grabbable cubes that light up on click |
| Zen Garden    | Daylight sand garden, rippling pond, bamboo, stackable stones            |

## Run it

```bash
npm install
npm run dev
```

Open the printed URL. WebXR requires a secure context: `localhost` works as-is;
to try it from a headset on your LAN, serve over HTTPS (e.g.
`npm run dev -- --host` behind a TLS tunnel).

## Controls

**Headset** — thumbstick to glide, right thumbstick to snap-turn 45°, point at
the floor and squeeze to teleport, point at an object and squeeze to grab it.
Floating plaques in front of you switch worlds without leaving VR.

**Desktop** — click the canvas to capture the cursor, mouse to look, `WASD` /
arrows to walk, `Shift` to sprint, click objects to drag them. The buttons in
the top-right switch worlds; `Enter VR` starts an immersive session.

## Layout

- `src/worlds/` — one file per world, registered in `src/worlds/index.ts`
- `src/components/Grabbable.tsx` — pointer-capture grabbing, shared by all worlds
- `src/components/Player.tsx` — XR origin, thumbstick locomotion, snap turn
- `src/hooks/useDesktopControls.ts` — non-XR fallback movement

Adding a world means dropping a component into `src/worlds/` and adding an entry
to the `worlds` array; the overlay and the in-VR switcher pick it up.
