const { app, BrowserWindow, session } = require('electron');
const path = require('path');

const LIVE_URL = process.env.MASARI_URL || '';

function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 1366,
    height: 860,
    title: 'منصة مساري | Masari.dz',
    autoHideMenuBar: true,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      devTools: false,
    },
  });

  // OS-level screen capture & screenshot protection:
  // Windows: SetWindowDisplayAffinity(WDA_EXCLUDEFROMCAPTURE) -> black in OBS/Snipping Tool
  // macOS: NSWindow.sharingType = .none
  mainWindow.setContentProtection(true);

  if (LIVE_URL) {
    mainWindow.loadURL(LIVE_URL);
  } else {
    mainWindow.loadFile(path.join(__dirname, '..', 'out', 'index.html'));
  }
}

app.whenReady().then(() => {
  // Block any display-media capture requests inside Electron
  session.defaultSession.setDisplayMediaRequestHandler((_request, callback) => {
    callback({});
  });

  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
