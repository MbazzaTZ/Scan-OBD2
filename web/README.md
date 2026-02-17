OBD2 Scanner PWA (web)

Quick start:

1. Install dependencies

```bash
cd web
npm install
```

2. Run dev server

```bash
npm run dev
```

3. Build for production

```bash
npm run build
```

4. The `dist/` folder can be deployed to any static host. To enable Add-to-Home-Screen on iOS, host over HTTPS and instruct users to use Safari -> Share -> Add to Home Screen.

Notes:
- Web Bluetooth has limited support (not available on iOS Safari). Use native app for Bluetooth on iPhone.
- This scaffold provides core pages mirroring the React Native app and a minimal service worker for offline caching.
