const { app, BrowserWindow, Menu, shell, dialog, ipcMain } = require('electron');
const fs = require('fs');
const path = require('path');
let autoUpdater = null;
try { autoUpdater = require('electron-updater').autoUpdater; } catch (e) {}
Menu.setApplicationMenu(null);
// use the graphics card even if Chromium put it on its blocklist, and rasterize canvas on the GPU
app.commandLine.appendSwitch('ignore-gpu-blocklist'); app.commandLine.appendSwitch('enable-gpu-rasterization'); app.commandLine.appendSwitch('enable-zero-copy');
let win;
function create() {
  win = new BrowserWindow({
    width: 1600, height: 900, fullscreen: true, show: false, backgroundColor: '#1d130d', title: 'PhoneLogy ' + app.getVersion(),
    icon: path.join(__dirname, 'app', 'icon-512.png'),
    webPreferences: { contextIsolation: true, backgroundThrottling: false, preload: path.join(__dirname, 'preload.js') }
  });
  win.webContents.setWindowOpenHandler(({ url }) => { shell.openExternal(url); return { action: 'deny' }; });
  win.webContents.on('before-input-event', (e, i) => {
    if (i.type === 'keyDown' && i.key === 'F11') { win.setFullScreen(!win.isFullScreen()); e.preventDefault(); }
  });
  // show the window only once the first frame (the boot logo) is painted: no white or half-drawn frame at start
  win.once('ready-to-show', () => win.show());
  setTimeout(() => { if (win && !win.isVisible()) win.show(); }, 4000);
  win.loadFile(path.join(__dirname, 'app', 'index.html'));
}
function toast(text) {
  if (!win) return;
  const js = `(()=>{const d=document.createElement('div');d.textContent=${JSON.stringify(text)};d.style.cssText='position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:#2b1d16;color:#f5ead8;padding:12px 20px;border-radius:14px;font:700 16px Nunito,sans-serif;z-index:99999;box-shadow:0 6px 20px rgba(0,0,0,.4)';document.body.appendChild(d);setTimeout(()=>d.remove(),6000)})()`;
  win.webContents.executeJavaScript(js).catch(() => {});
}
function setupUpdates() {
  // portable exe cannot self-update; only the installed version does
  if (!autoUpdater || !app.isPackaged || process.env.PORTABLE_EXECUTABLE_FILE || process.platform === 'darwin') return;
  autoUpdater.autoDownload = true;
  autoUpdater.autoInstallOnAppQuit = true;
  autoUpdater.on('update-available', i => toast('Найдено обновление ' + i.version + ', скачиваю… / Update ' + i.version + ' found, downloading…'));
  autoUpdater.on('update-downloaded', async i => {
    const r = await dialog.showMessageBox(win, {
      type: 'info', buttons: ['Обновить сейчас / Update now', 'Позже / Later'], defaultId: 0, cancelId: 1,
      title: 'PhoneLogy', message: 'Обновление ' + i.version + ' готово', detail: 'Игра перезапустится, прогресс сохранится.\nThe game will restart, your progress is kept.'
    });
    if (r.response === 0) autoUpdater.quitAndInstall(true, true);
  });
  autoUpdater.on('error', () => {});
  const check = () => autoUpdater.checkForUpdates().catch(() => {});
  setTimeout(check, 4000);
  setInterval(check, 30 * 60 * 1000);
}
// Miron Hub читает этот файл и показывает достижения в оверлее (Shift+Tab)
let hubT = null, hubData = null;
ipcMain.on('hub-report', (_, d) => {
  hubData = d; clearTimeout(hubT);
  hubT = setTimeout(() => {
    try {
      const dir = path.join(app.getPath('appData'), 'MironHub', 'games');
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(path.join(dir, 'phonelogy.json'), JSON.stringify(hubData));
    } catch (e) {}
  }, 500);
});
app.whenReady().then(() => { create(); setupUpdates(); });
app.on('window-all-closed', () => app.quit());
