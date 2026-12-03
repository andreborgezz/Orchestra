export interface AppConfig {
  isDev: boolean;
  isTest: boolean;
  appVersion: string;
}

export interface IpcChannels {
  'window:minimize': () => void;
  'window:maximize': () => void;
  'window:close': () => void;
}

export interface WindowControls {
  minimize: () => Promise<void>;
  maximize: () => Promise<void>;
  close: () => Promise<void>;
}
