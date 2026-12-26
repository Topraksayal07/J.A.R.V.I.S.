// Bridge between the page and the desktop shell: key storage and the global shortcut.
const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('jarvisDesk', {
  getKeys: () => ipcRenderer.invoke('keys:get'),
  setKeys: (keys) => ipcRenderer.invoke('keys:set', keys),
  isSecure: () => ipcRenderer.invoke('keys:secure'),
  onSummon: (fn) => ipcRenderer.on('summon', () => fn()),
});
