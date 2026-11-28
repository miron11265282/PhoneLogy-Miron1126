const { app, BrowserWindow, Menu, shell } = require('electron');
const path = require('path');
Menu.setApplicationMenu(null);
function create() {
  const w = new BrowserWindow({
    width: 1600, height: 900, fullscreen: true, backgroundColor: '#2b1d16', title: 'PhoneLogy',
    icon: path.join(__dirname, 'app', 'icon-512.png'),
    webPreferences: { contextIsolation: true, backgroundThrottling: false }
  });
  w.webContents.setWindowOpenHandler(({ url }) => { shell.openExternal(url); return { action: 'deny' }; });
  w.webContents.on('before-input-event', (e, i) => {
    if (i.type === 'keyDown' && i.key === 'F11') { w.setFullScreen(!w.isFullScreen()); e.preventDefault(); }
  });
  w.loadFile(path.join(__dirname, 'app', 'index.html'));
}
app.whenReady().then(create);
app.on('window-all-closed', () => app.quit());
