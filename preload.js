// Preload script — keeps contextIsolation and exposes safe APIs if needed
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('appInfo', {
  name: 'Joyful Desktop App',
  version: '1.0.0'
});

// Expose a small API to allow renderer to request menu bar visibility changes
contextBridge.exposeInMainWorld('electronAPI', {
  setMenuBarVisibility: (visible) => ipcRenderer.invoke('set-menu-visibility', !!visible),
  setFullScreen: (flag) => ipcRenderer.invoke('set-fullscreen', !!flag)
});
