import { contextBridge, ipcRenderer } from "electron";

contextBridge.exposeInMainWorld("electronAPI", {
  /** Сменить иконку Трэя */
  switchTray: () => ipcRenderer.send("tray-switch"),

  exit: () => ipcRenderer.send("app-exit"),
});

declare global {
  interface Window {
    electronAPI: {
      /** Сменить иконку Трэя */
      switchTray: () => void;
      exit: () => void;
    };
  }
}
