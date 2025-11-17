# Joyful Desktop App

Minimal Electron app scaffold.

How to run (Windows PowerShell):

```powershell
cd "c:\Users\Salvador\OneDrive\Desktop\joyfuldesktopapp"
npm install
npm start
```

Notes:
- Electron is added as a devDependency in `package.json`. If you want to bundle for distribution, consider using `electron-builder` or `electron-forge`.
- `preload.js` exposes a tiny `appInfo` API to the renderer while keeping `contextIsolation` enabled.
 - For development, `electron-reload` is installed as a devDependency so the app reloads when files change. It's loaded automatically when `NODE_ENV` is not `production`.
