# VR Worlds — Unity (OpenXR)

A Unity 6 / OpenXR version of the same three worlds. Everything is generated
from code at runtime (`Assets/Scripts/`), so the project holds no binary scenes
or assets and stays reviewable in a diff.

> Not built or run yet — this was authored without a Unity Editor available.
> Expect to fix small package-version or URP-template details on first open.

## Open it

1. Unity Hub → **Add project from disk** → select `vr-worlds-unity/`.
   The editor version is pinned in `ProjectSettings/ProjectVersion.txt`
   (6000.0.32f1); Unity generates the remaining project settings on first open.
2. Let the package manager resolve `Packages/manifest.json` (XR Interaction
   Toolkit 3.x, OpenXR, Input System, URP).
3. **Edit → Project Settings → XR Plug-in Management** → enable **OpenXR** for
   your target platform and add an interaction profile for your controllers.
4. **Window → Package Manager → XR Interaction Toolkit → Samples** → import
   *Starter Assets*, then drag the `XR Origin (XR Rig)` prefab into a new scene.
5. Create an empty GameObject in that scene, add the `WorldSwitcher` component,
   and press Play. Tab (or the bound input action) cycles worlds.

## Scripts

| File                  | Role                                                       |
| --------------------- | ---------------------------------------------------------- |
| `WorldDefinition.cs`  | Data for each world: palette, fog, prop kind and count     |
| `WorldBuilder.cs`     | Builds ground, props and `XRGrabInteractable` objects       |
| `WorldSwitcher.cs`    | Loads a world, cycles to the next one on input             |
| `PulseScale.cs`       | Breathing animation for the Neon Grid pillars              |
| `Materials.cs`        | URP Lit material helpers (opaque / emissive)               |

Adding a world means appending an entry to `WorldDefinition.All` and, if it
needs new geometry, a case in `WorldBuilder.CreateProps`.
