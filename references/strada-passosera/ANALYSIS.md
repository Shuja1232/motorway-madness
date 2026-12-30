# STRADA Passo Sera — Graphics Reference Analysis

## Purpose
This is a research reference for the M-2 DRIVE BY SADOGAR graphics overhaul. It is not game code to merge wholesale. Study its rendering techniques and selectively re-implement compatible ideas in the M-2 DRIVE renderer while preserving M-2 DRIVE gameplay, controls, saves, menus and mobile stability.

## Source identity and snapshot
- Original project: https://github.com/Leonxlnx/Strada
- Playable reference: https://strada-passo-sera.lexn8.chatgpt.site/
- Upstream branch: main
- Pinned upstream commit: 49c6e860c5370dbeac152e8b1a59f57cb88c219a
- Upstream tree: bf07733cadf029dda0a468798fa1bdc4098f0199
- License: MIT (retain copyright and license notices for any copied/substantial code).
- The `source` entry beside this document is a Git submodule pointer to that exact upstream commit. It keeps the source linked without duplicating the 143 MB repository or mixing third-party files into the game build.

## What the project is
STRADA is a Three.js 0.180.0 / WebGL 2 driving game with a continuous 24 km alpine-to-coastal route, three player cars, AI traffic/rivals, changing weather, time trials, road races, photo mode, cockpit views and touch controls. The README describes a streaming landscape and an offline portable build.

## Graphics architecture discovered in source

### 1. Renderer and multi-pass lighting
- `src/renderer.js` coordinates the scene and separate render passes: main scene, cached directional shadows, vehicle reflection probe, road mirror/reflection texture, cockpit mirrors and post/reconstruction work.
- It creates a 256 px cube reflection target initially, a 720×405 mirror render target, and separate shadow camera/depth resources. Reflection and shadow updates are scheduled rather than fully regenerated every frame.
- `src/light.js` centralizes sun direction, key light, bounce light, atmospheric mist, dusk, rain/wetness, tunnel lighting and shared GLSL uniforms.
- `snapShadow()` quantizes the shadow camera to texel increments to reduce shimmering when the camera/world moves.

**Transfer idea for M-2 DRIVE:** first improve stable directional lighting and contact shadows; then add controlled car/environment reflections. Avoid copying STRADA's many passes until profiling proves the device can sustain them.

### 2. Six quality profiles and adaptive resolution
- `src/fidelity.js` defines Auto, Low, Medium, High, X-High and Ultra profiles.
- Profiles budget pixel count, mirror resolution, reflection probe size, shadow map size, atmosphere detail, vegetation density and view distances independently.
- Handheld Auto and Low cap the main render at 1.28 MP and 0.96 MP. Selected distant panorama/building/landscape textures are downscaled on small touch devices; road markings, signs, near foliage, paint and instruments retain source detail.
- `src/driving-resolution.js` uses WebGL 2 timer queries when available and changes internal resolution gradually, with thresholds/hysteresis to avoid visible oscillation.
- `src/surface-images.js` uses smaller source images on compact handhelds and restores full-size images when quality is raised.

**Transfer idea:** introduce explicit device tiers and separate budgets for render resolution, shadows, reflections, vegetation and texture memory. Keep near-road detail sharp while reducing distant scenery first. Use conservative adaptive resolution and test on actual target phones/tablets.

### 3. Terrain, road and streaming world
- `src/route.js` defines a 24,000 m route split into six regions and 80 m chunks. It builds a shared arc-length path with elevation, heading, curvature, grade and banking tables.
- `src/landscape.js` streams road, grove and soil packets around the player. A single worker keeps the generation queue bounded; old chunks outside the active window are discarded.
- `src/nature.js`, `src/scatter.js`, `src/vegetation.js`, `src/nature-lod.js` and related modules build instanced/scattered vegetation and distance-aware levels of detail.
- Terrain/landscape content is procedural and also uses prebuilt binary model data and Blender-authored set pieces.

**Transfer idea:** improve M-2 road shoulders, terrain profile, roadside placement and chunk culling without replacing its route/gameplay system. Use instancing and distance-based LOD for trees, poles, signs and rocks.

### 4. Materials, road surface and wet weather
- `src/surface.js` contains custom GLSL material logic for the road, ground, water/creek and other surfaces.
- The road shader uses a weather texture, a surface/chip texture, wetness and a mirror map; puddle rings and ripples are procedural shader effects.
- `src/light.js` blends sun/key/bounce/mist values as weather and time-of-day change.
- `src/weather.js` renders bounded world-space rain particles around the camera (17,736 capacity), with wind-relative motion and distance fade.
- Surface texture loading preserves alpha channels because some atlases encode roughness/occlusion there.

**Transfer idea:** prioritize a better asphalt material (albedo + roughness variation + subtle normal/bump detail), wetness response, puddles only where appropriate, and coherent sky/fog lighting. Do not add expensive full-screen effects before base materials look correct.

### 5. Vehicle appearance and LOD
- `src/motor.js` supplies vehicle data and models; `src/coach-lod.js` provides a verified reduced triangle set for chase-camera views. Its generated proof checks source geometry hashes and only uses the compact draw in the rear chase-camera visibility region.
- The renderer has a vehicle reflection probe and separate mirror/reflection paths.
- Cockpit, glass, lamps, paint and trim have dedicated modules.

**Transfer idea:** improve M-2 vehicle paint/clearcoat, glass, headlamps, wheel materials and grounded contact shadows. Only add model LOD if the current vehicle meshes are heavy and profiling identifies them as a bottleneck.

## Recommended M-2 DRIVE implementation order
1. Capture baseline screenshots and performance on desktop + iPhone/iPad/Android; record current render pipeline and asset formats.
2. Audit existing M-2 shaders/materials and identify the lowest-risk visual wins.
3. Upgrade daylight/sky/fog and directional lighting while keeping the existing camera and scene.
4. Upgrade asphalt/roadside material response and environment color consistency.
5. Improve vehicle paint, glass, lights, wheels and contact shadows.
6. Add instanced roadside detail and distance-based vegetation/prop LOD.
7. Add optional wet-road/rain effects only after dry-weather performance is stable.
8. Add quality presets and dynamic resolution with explicit mobile caps.
9. Test each stage on the same devices and compare screenshots/FPS/thermal behavior. Keep each phase isolated and reversible.

## Compatibility and caution
- STRADA uses Three.js 0.180.0 and a custom WebGL 2 renderer with many bespoke GLSL modules. Do not assume its shaders or modules can be dropped into M-2 DRIVE unchanged.
- M-2 DRIVE's engine, renderer, scene graph, assets, build and menu systems are separate. Treat STRADA as a design/engineering reference, not a replacement project.
- Preserve M-2 DRIVE's gameplay logic and existing feature behavior. Make graphics changes additive, incremental and backed by a clean baseline/rollback point.
- Never copy externally licensed music or third-party assets without checking their individual terms. The STRADA repository is MIT, but its README explicitly notes separately licensed film tracks and third-party library licenses.

## Key upstream files to study
- `src/renderer.js` — render passes, reflection targets, scene orchestration.
- `src/light.js` — lighting rig, atmosphere and shared GLSL.
- `src/fidelity.js` — quality budgets and reflection scheduling.
- `src/driving-resolution.js` — adaptive resolution and GPU timing.
- `src/route.js`, `src/landscape.js` — route geometry and streaming.
- `src/nature.js`, `src/scatter.js`, `src/nature-lod.js` — vegetation generation and LOD.
- `src/surface.js`, `src/surface-images.js` — materials and texture strategy.
- `src/weather.js` — rain rendering.
- `src/coach-lod.js`, `src/motor.js` — vehicle geometry and LOD.
- `art/*.blend`, `art/*.py` — editable Blender scenes and procedural asset generators.

## Verification note
This analysis is based on the pinned source snapshot and README/source files inspected on 2026-12-31. Re-check upstream changes before using this as an implementation specification.
