const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');

// Enable live reload in development using electron-reload
try {
  if (process.env.NODE_ENV !== 'production') {
    require('electron-reload')(__dirname, {
      electron: require(path.join(__dirname, 'node_modules', 'electron')),
      awaitWriteFinish: true,
      // watch these files for reload
      // you can customize extensions or paths
    });
  }
} catch (err) {
  // ignore if electron-reload is not available
}

function createWindow() {
  // Use the project `assets/icon.png` for the window icon. On Windows/Linux
  // BrowserWindow accepts a PNG path; for production (installer) you'll want
  // to provide a proper .ico/.icns when packaging the app.
  const iconPath = path.join(__dirname, 'assets', 'icon.png');
  const win = new BrowserWindow({
    width: 900,
    height: 600,
    icon: iconPath,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js')
    }
  });

  win.loadFile('index.html');
  // win.webContents.openDevTools();
}

// handle requests from renderer to set menu bar visibility
ipcMain.handle('set-menu-visibility', (event, visible) => {
  try{
    const win = BrowserWindow.fromWebContents(event.sender);
    if(win && typeof win.setMenuBarVisibility === 'function'){
      win.setMenuBarVisibility(!!visible);
      return true;
    }
  }catch(e){ console.warn('set-menu-visibility handler error', e); }
  return false;
});

// handle requests from renderer to set fullscreen
ipcMain.handle('set-fullscreen', (event, flag) => {
  try{
    const win = BrowserWindow.fromWebContents(event.sender);
    if(win && typeof win.setFullScreen === 'function'){
      win.setFullScreen(!!flag);
      return true;
    }
  }catch(e){ console.warn('set-fullscreen handler error', e); }
  return false;
});

app.whenReady().then(() => {
  // On macOS set the Dock icon as well (if available)
  try{
    const macIcon = path.join(__dirname, 'assets', 'icon.png');
    if(process.platform === 'darwin'){
      const { nativeImage } = require('electron');
      const ni = nativeImage.createFromPath(macIcon);
      if(ni && !ni.isEmpty && app.dock && typeof app.dock.setIcon === 'function'){
        app.dock.setIcon(ni);
      }
    }
  }catch(e){ console.warn('Failed to set macOS dock icon', e); }

  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
