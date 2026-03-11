import { contextBridge, ipcRenderer } from 'electron';

const electronAPI = {
  getAppVersion: () => ipcRenderer.invoke('get-app-version'),
  getPlatform: () => ipcRenderer.invoke('get-platform'),
  minimizeWindow: () => ipcRenderer.invoke('minimize-window'),
  maximizeWindow: () => ipcRenderer.invoke('maximize-window'),
  closeWindow: () => ipcRenderer.invoke('close-window'),

  // Config APIs
  getConfig: () => ipcRenderer.invoke('get-config'),
  saveConfig: (config: Record<string, any>) => ipcRenderer.invoke('save-config', config),
  hasConfiguredKeys: () => ipcRenderer.invoke('has-configured-keys'),
};

contextBridge.exposeInMainWorld('electron', electronAPI);

export type ElectronAPI = typeof electronAPI;
