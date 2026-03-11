export interface ElectronAPI {
  getAppVersion: () => Promise<string>;
  getPlatform: () => Promise<string>;
  minimizeWindow: () => Promise<void>;
  maximizeWindow: () => Promise<void>;
  closeWindow: () => Promise<void>;
  getConfig: () => Promise<Record<string, any> | null>;
  saveConfig: (config: Record<string, any>) => Promise<{ success: boolean }>;
  hasConfiguredKeys: () => Promise<boolean>;
}

declare global {
  interface Window {
    electron: ElectronAPI;
  }
}

export {};
