# ORBITAL FORGE 3D — Browser Flight Simulator

Three.js-powered, mobile-friendly 3D rocket flight simulator alpha.

## Run locally
Serve this folder over HTTP (ES modules do not run reliably from file://):

```bash
python3 -m http.server 8000
```

Open http://localhost:8000.

## Controls
- IGNITE ENGINE / SHUT DOWN ENGINE: toggle main engine
- THROTTLE slider or +/- buttons: throttle setting
- Drag canvas: orbit camera
- Mouse wheel: zoom
- Keyboard: Space engine, W/S throttle, R reset

## Deployment
Render Static Site, root directory `orbital-forge`, build command `echo "Static site: no build step"`, publish directory `.`.

## Prototype limitations
This is an early playable vertical slice. The current flight model is intentionally simplified and is not yet a validated high-fidelity orbital mechanics solver. The altitude and objective values are prototype game units. Next milestones: real orbital integration and maneuver planning, staged vehicle assembly, landing/re-entry, additional celestial bodies, audio, richer PBR assets, and device profiling.
