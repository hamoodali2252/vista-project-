// VISSTA desktop shell (Electron main process), Windows and macOS.
// Runs fully offline: no network access, all data stays in a local encrypted file.
const { app, BrowserWindow, Menu, ipcMain, dialog, powerSaveBlocker, shell, session } = require('electron');
const path = require('path');
const fs = require('fs');
const os = require('os');

const DATA_DIR = path.join(app.getPath('userData'), 'data');           // Windows: %APPDATA%\VISSTA\data   Mac: ~/Library/Application Support/VISSTA/data
const VAULT = path.join(DATA_DIR, 'vissta-vault.json');                // AES-256 encrypted by the app before it gets here
const EXPORT_DIR = path.join(app.getPath('documents'), 'VISSTA');      // Documents/VISSTA: CSV exports
const REPORTS_DIR = path.join(EXPORT_DIR, 'Reports');                  // Documents/VISSTA/Reports: PDF reports, saved automatically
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
  win.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  win.webContents.on('will-navigate', (e, url) => { if (!url.startsWith('file:')) e.preventDefault(); });
  win.on('closed', () => { win = null; });
}

app.whenReady().then(() => {
  // No menu: Ctrl+Q / Ctrl+S / Ctrl+R stay free for the examiner keys.
  // On macOS keep only a minimal app menu so Cmd+Q still quits the app.
  if (process.platform === 'darwin') Menu.setApplicationMenu(Menu.buildFromTemplate([{ role: 'appMenu' }, { role: 'editMenu' }]));
  else Menu.setApplicationMenu(null);
  // Block every network request: the assessment must never depend on (or leak to) the internet.
  session.defaultSession.webRequest.onBeforeRequest((d, cb) => cb({ cancel: !/^(file|devtools|data|blob):/.test(d.url) }));
  session.defaultSession.setPermissionRequestHandler((wc, perm, cb) => cb(perm === 'fullscreen'));
  fs.mkdirSync(DATA_DIR, { recursive: true });
  createWindow();
});
app.on('window-all-closed', () => app.quit());

const safeName = (n) => String(n).replace(/[^\w.\- ]+/g, '_').slice(0, 120);
const inside = (p, dir) => { const r = path.relative(dir, path.resolve(String(p))); return !!r && !r.startsWith('..') && !path.isAbsolute(r); };
function uniquePath(p) {
  if (!fs.existsSync(p)) return p;
  const { dir, name, ext } = path.parse(p);
  for (let i = 2; ; i++) { const q = path.join(dir, `${name} (${i})${ext}`); if (!fs.existsSync(q)) return q; }
}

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

// ---------- CSV export (Save dialog) ----------
ipcMain.handle('file:save', async (_e, { name, text }) => {
  fs.mkdirSync(EXPORT_DIR, { recursive: true });
  const r = await dialog.showSaveDialog(win, { defaultPath: path.join(EXPORT_DIR, safeName(name)), filters: [{ name: 'CSV', extensions: ['csv'] }, { name: 'JSON', extensions: ['json'] }] });
  if (r.canceled || !r.filePath) return null;
  await fs.promises.writeFile(r.filePath, '\uFEFF' + text, 'utf8');      // BOM so Excel opens Hebrew correctly
  return r.filePath;
});

// ---------- PDF reports ----------
// The page sends a complete, self-contained report document. It is rendered in a hidden window
// (no scripts), printed to PDF and saved straight to Documents/VISSTA/Reports, with no dialog.
// ask=true shows a Save dialog instead ("Save as...").
ipcMain.handle('pdf:make', async (_e, { html, name, ask }) => {
  if (typeof html !== 'string' || html.length > 50 * 1024 * 1024) throw new Error('bad report');
  fs.mkdirSync(REPORTS_DIR, { recursive: true });
  let target;
  if (ask) {
    const r = await dialog.showSaveDialog(win, { defaultPath: path.join(REPORTS_DIR, safeName(name)), filters: [{ name: 'PDF', extensions: ['pdf'] }] });
    if (r.canceled || !r.filePath) return null;
    target = r.filePath;
  } else target = uniquePath(path.join(REPORTS_DIR, safeName(name)));
  const tmp = path.join(os.tmpdir(), `vissta-report-${process.pid}-${Date.now()}.html`);
  await fs.promises.writeFile(tmp, html, 'utf8');
  const pw = new BrowserWindow({ show: false, webPreferences: { javascript: false, sandbox: true, contextIsolation: true } });
  try {
    await pw.loadFile(tmp);
    const pdf = await pw.webContents.printToPDF({ printBackground: true, pageSize: 'A4', margins: { marginType: 'default' }, displayHeaderFooter: true,
      headerTemplate: '<span></span>', footerTemplate: '<div style="width:100%;font-size:8px;color:#6b7c88;text-align:center;font-family:Arial">VISSTA · <span class="pageNumber"></span> / <span class="totalPages"></span></div>' });
    await fs.promises.writeFile(target, pdf);
    return target;
  } finally { pw.destroy(); fs.promises.unlink(tmp).catch(() => {}); }
});
// Open a saved report, or show it in its folder. Only files inside Documents/VISSTA.
ipcMain.handle('file:open', async (_e, p) => { if (!inside(p, EXPORT_DIR)) throw new Error('not allowed'); return shell.openPath(path.resolve(p)); });
ipcMain.handle('file:show', async (_e, p) => { if (!inside(p, EXPORT_DIR)) throw new Error('not allowed'); shell.showItemInFolder(path.resolve(p)); return true; });
ipcMain.handle('folder:open', async (_e, which) => {
  const p = which === 'data' ? DATA_DIR : which === 'reports' ? REPORTS_DIR : EXPORT_DIR;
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
  app: app.getVersion(), electron: process.versions.electron, chrome: process.versions.chrome, platform: process.platform,
  os: `${process.platform === 'darwin' ? 'macOS' : os.type()} ${os.release()} (${os.arch()})`, dataDir: DATA_DIR, exportDir: EXPORT_DIR, reportsDir: REPORTS_DIR
}));
