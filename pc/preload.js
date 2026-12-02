const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('nativeQuit', () => ipcRenderer.send('quit-game'));
