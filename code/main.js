// VISSTA desktop shell (Electron main process).
// Runs fully offline: no network access, all data stays in a local encrypted file.
const { app, BrowserWindow, Menu, ipcMain, dialog, powerSaveBlocker, shell, session } = require('electron');
const path = require('path');
const fs = require('fs');
const os = require('os');

const DATA_DIR = path.join(app.getPath('userData'), 'data');           // e.g. %APPDATA%\VISSTA\data
const VAULT = path.join(DATA_DIR, 'vissta-vault.json');                // AES-256 encrypted by the app before it gets here
const EXPORT_DIR = path.join(app.getPath('documents'), 'VISSTA');      // default folder for CSV / PDF exports
let win = null;
let blocker = null;

// Only one copy of the app at a time, so two windows never write the same data file.
if (!app.requestSingleInstanceLock()) app.quit();
app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });

function createWindow() {
  win = new BrowserWindow({
    width: 1400, height: 900, minWidth: 1024, minHeight: 700,
    show: false, backgroundColor: '#0a5791', title: 'VISSTA',
    autoHideMenuBar: true, fullscreenable: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true, nodeIntegration: false, sandbox: true,
      spellcheck: false, backgroundThrottling: false            // keep timers precise while the test runs
    }
  });
  win.once('ready-to-show', () => { win.maximize(); win.show(); });
  win.loadFile(path.join(__dirname, 'app', 'index.html'));
  // Never open other pages inside the app.
  win.webContents.setWindowOpenHandler(({ url }) => { if (/^https?:/.test(url)) shell.openExternal(url); return { action: 'deny' }; });
  win.webContents.on('will-navigate', (e, url) => { if (!url.startsWith('file:')) e.preventDefault(); });
  win.on('closed', () => { win = null; });
}

app.whenReady().then(() => {
  Menu.setApplicationMenu(null);   // no menu: Ctrl+Q / Ctrl+S / Ctrl+R stay free for the examiner keys
  // Block every network request: the assessment must never depend on (or leak to) the internet.
  session.defaultSession.webRequest.onBeforeRequest((d, cb) => cb({ cancel: !/^(file|devtools|data|blob):/.test(d.url) }));
  session.defaultSession.setPermissionRequestHandler((wc, perm, cb) => cb(perm === 'fullscreen'));
  fs.mkdirSync(DATA_DIR, { recursive: true });
  createWindow();
});
app.on('window-all-closed', () => app.quit());

// ---------- storage: one encrypted vault file, written atomically ----------
ipcMain.handle('vault:read', async () => {
  try { return await fs.promises.readFile(VAULT, 'utf8'); } catch { return null; }
});
ipcMain.handle('vault:write', async (_e, text) => {
  if (typeof text !== 'string' || text.length > 200 * 1024 * 1024) throw new Error('bad vault data');
  const tmp = VAULT + '.tmp';
  await fs.promises.writeFile(tmp, text, 'utf8');
  try { await fs.promises.copyFile(VAULT, VAULT + '.bak'); } catch {}   // keep the previous version as a backup
  await fs.promises.rename(tmp, VAULT);                                   // rename = all-or-nothing on crash
  return true;
});

// ---------- exports ----------
ipcMain.handle('file:save', async (_e, { name, text }) => {
  fs.mkdirSync(EXPORT_DIR, { recursive: true });
  const safe = String(name).replace(/[^\w.\- ]+/g, '_');
  const r = await dialog.showSaveDialog(win, { defaultPath: path.join(EXPORT_DIR, safe), filters: [{ name: 'CSV', extensions: ['csv'] }, { name: 'JSON', extensions: ['json'] }] });
  if (r.canceled || !r.filePath) return null;
  await fs.promises.writeFile(r.filePath, '﻿' + text, 'utf8');      // BOM so Excel opens Hebrew correctly
  return r.filePath;
});
ipcMain.handle('file:pdf', async (_e, { name }) => {
  fs.mkdirSync(EXPORT_DIR, { recursive: true });
  const safe = String(name).replace(/[^\w.\- ]+/g, '_');
  const r = await dialog.showSaveDialog(win, { defaultPath: path.join(EXPORT_DIR, safe), filters: [{ name: 'PDF', extensions: ['pdf'] }] });
  if (r.canceled || !r.filePath) return null;
  const pdf = await win.webContents.printToPDF({ printBackground: true, pageSize: 'A4', margins: { marginType: 'default' } });
  await fs.promises.writeFile(r.filePath, pdf);
  return r.filePath;
});
ipcMain.handle('folder:open', async (_e, which) => {
  const p = which === 'data' ? DATA_DIR : EXPORT_DIR;
  fs.mkdirSync(p, { recursive: true });
  return shell.openPath(p);
});

// ---------- session: keep the screen awake and in focus while a test runs ----------
ipcMain.handle('session:state', (_e, running) => {
  if (running && blocker === null) blocker = powerSaveBlocker.start('prevent-display-sleep');
  if (!running && blocker !== null) { powerSaveBlocker.stop(blocker); blocker = null; }
  if (win) win.setAlwaysOnTop(!!running, 'screen-saver');
  return true;
});

ipcMain.handle('app:info', () => ({
  app: app.getVersion(), electron: process.versions.electron, chrome: process.versions.chrome,
  os: `${os.type()} ${os.release()} (${os.arch()})`, dataDir: DATA_DIR, exportDir: EXPORT_DIR
}));
