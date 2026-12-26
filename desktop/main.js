// Windows (and Linux/Mac) desktop shell for the assistant page (../index.html).
const { app, BrowserWindow, Tray, Menu, globalShortcut, ipcMain, safeStorage, shell, nativeImage, session } = require('electron');
const path = require('path');
const fs = require('fs');

if (!app.requestSingleInstanceLock()) app.quit();

const SHORTCUT = 'Alt+Shift+J';
const icon = nativeImage.createFromPath(path.join(__dirname, 'icon.png'));
let win = null, tray = null, quitting = false;

// API keys live in the user's profile folder, encrypted with the OS key store
// (DPAPI on Windows) when it is available. They never leave this machine
// except in requests to the provider the user picked.
const keyFile = () => path.join(app.getPath('userData'), 'keys.bin');
function readKeys() {
  try {
    const buf = fs.readFileSync(keyFile());
    const text = safeStorage.isEncryptionAvailable() ? safeStorage.decryptString(buf) : buf.toString('utf8');
    return JSON.parse(text);
  } catch { return {}; }
}
function writeKeys(keys) {
  const clean = {};
  for (const k of ['anthropic', 'openai', 'gemini']) if (typeof keys?.[k] === 'string') clean[k] = keys[k].slice(0, 400);
  const text = JSON.stringify(clean);
  fs.writeFileSync(keyFile(), safeStorage.isEncryptionAvailable() ? safeStorage.encryptString(text) : Buffer.from(text, 'utf8'));
}
ipcMain.handle('keys:get', () => readKeys());
ipcMain.handle('keys:set', (_e, keys) => { writeKeys(keys); return true; });
ipcMain.handle('keys:secure', () => safeStorage.isEncryptionAvailable());

function show() {
  if (!win) return;
  if (win.isMinimized()) win.restore();
  win.show();
  win.focus();
}
function summon() { show(); win?.webContents.send('summon'); }

function createWindow() {
  win = new BrowserWindow({
    width: 1000, height: 760, minWidth: 420, minHeight: 560,
    backgroundColor: '#04090b', title: 'Jarvis', icon, autoHideMenuBar: true, show: false,
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false, sandbox: true },
  });
  win.removeMenu();
  win.loadFile(path.join(__dirname, '..', 'index.html'));
  win.once('ready-to-show', () => { if (!process.argv.includes('--hidden')) win.show(); });
  // Links open in the user's browser, never inside the app.
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https:\/\//.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });
  win.webContents.on('will-navigate', (e, url) => {
    if (url.startsWith('file://')) return;
    e.preventDefault();
    if (/^https:\/\//.test(url)) shell.openExternal(url);
  });
  // Closing hides to the tray; "Çıkış" in the tray menu quits.
  win.on('close', (e) => { if (!quitting) { e.preventDefault(); win.hide(); } });
}

function buildTray() {
  tray = new Tray(icon.resize({ width: 16, height: 16 }));
  tray.setToolTip(`Jarvis (${SHORTCUT})`);
  const refresh = () => tray.setContextMenu(Menu.buildFromTemplate([
    { label: 'Göster', click: show },
    { label: 'Dinle', click: summon },
    { type: 'separator' },
    {
      label: 'Windows ile başlat', type: 'checkbox', checked: app.getLoginItemSettings().openAtLogin,
      click: (item) => { app.setLoginItemSettings({ openAtLogin: item.checked, args: ['--hidden'] }); refresh(); },
    },
    { type: 'separator' },
    { label: 'Çıkış', click: () => { quitting = true; app.quit(); } },
  ]));
  refresh();
  tray.on('click', show);
}

app.on('second-instance', show);
app.whenReady().then(() => {
  const allowed = new Set(['media', 'notifications', 'clipboard-sanitized-write']);
  session.defaultSession.setPermissionRequestHandler((_wc, perm, cb) => cb(allowed.has(perm)));
  session.defaultSession.setPermissionCheckHandler((_wc, perm) => allowed.has(perm));
  createWindow();
  buildTray();
  globalShortcut.register(SHORTCUT, summon);
});
app.on('before-quit', () => { quitting = true; });
app.on('will-quit', () => globalShortcut.unregisterAll());
