import path from "node:path";
import { app, ipcMain, screen } from "electron";
import { TrayManager, TrayWindow } from "../components";

let trayWindow: TrayWindow;
let trayManager: TrayManager;

export const onReady = () => {
  trayWindow = new TrayWindow();

  // HMR
  if (MAIN_WINDOW_VITE_DEV_SERVER_URL) {
    trayWindow.loadURL(MAIN_WINDOW_VITE_DEV_SERVER_URL);
  } else {
    trayWindow.loadFile(
      path.join(__dirname, `../renderer/${MAIN_WINDOW_VITE_NAME}/index.html`),
    );
  }

  trayManager = new TrayManager({
    onIconClick: () =>
      trayWindow.isVisible() ? trayWindow.hide() : trayWindow.positionWindow(trayManager.getBounds()),
  });

  // TODO: Перенести в отдельный файл
  ipcMain.on("app-exit", () => app.exit());
};
