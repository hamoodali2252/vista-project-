// The only bridge between the page and the computer. The page gets these few functions and nothing else.
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('vissta', {
  readVault: () => ipcRenderer.invoke('vault:read'),
  writeVault: (text) => ipcRenderer.invoke('vault:write', text),
  saveFile: (name, text) => ipcRenderer.invoke('file:save', { name, text }),
  makePdf: (html, name, ask) => ipcRenderer.invoke('pdf:make', { html, name, ask: !!ask }),
  openPath: (p) => ipcRenderer.invoke('file:open', p),
  showInFolder: (p) => ipcRenderer.invoke('file:show', p),
  openFolder: (which) => ipcRenderer.invoke('folder:open', which),
  sessionState: (running) => ipcRenderer.invoke('session:state', running),
  info: () => ipcRenderer.invoke('app:info')
});
