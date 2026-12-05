const { app, BrowserWindow, Menu, shell } = require('electron');
const path = require('path');
const OPTS = {
  "title": "Ingenium",
  "entry": "Ingenium(1).html",
  "width": 1000,
  "height": 700,
  "resizable": true,
  "maximize": false,
  "hideMenu": true,
  "single": true
};
if (OPTS.single && !app.requestSingleInstanceLock()) app.quit();
function createWindow() {
  const win = new BrowserWindow({
    width: OPTS.width, height: OPTS.height, resizable: OPTS.resizable, title: OPTS.title,
    autoHideMenuBar: OPTS.hideMenu,
    webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true }
  });
  if (OPTS.maximize) win.maximize();
  win.loadFile(path.join(__dirname, 'app', OPTS.entry));
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:/i.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });
}
app.whenReady().then(() => {
  if (OPTS.hideMenu) Menu.setApplicationMenu(null);
  createWindow();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});
app.on('window-all-closed', () => app.quit());
