// Мост для Miron Hub: игра сообщает достижения и статистику, Hub показывает их в оверлее Shift+Tab
const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('mironHub', { report: data => ipcRenderer.send('hub-report', data) });
