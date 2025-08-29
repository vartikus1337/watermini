import path from "node:path";
import { app, ipcMain, screen } from "electron";
import { TrayManager, TrayWindow } from "../components";

let trayWindow: TrayWindow;
let trayManager: TrayManager;

export const onReady = () => {
  trayWindow = new TrayWindow();
  trayWindow.webContents.openDevTools();

  if (MAIN_WINDOW_VITE_DEV_SERVER_URL) {
    trayWindow.loadURL(MAIN_WINDOW_VITE_DEV_SERVER_URL);
  } else {
    trayWindow.loadFile(
      path.join(__dirname, `../renderer/${MAIN_WINDOW_VITE_NAME}/index.html`),
    );
  }

  trayManager = new TrayManager(trayWindow, positionWindow);
  trayManager.createTray();

  // TODO: Перенести в отдельный файл
  ipcMain.on("app-exit", () => app.exit());
};

// TODO: Перенести в отдельный файл
function positionWindow() {
  const trayBounds = trayManager.getBounds();

  if (trayBounds.width > 0 && trayBounds.height > 0) {
    // Normal positioning for X11
    const x = trayBounds.x + trayBounds.width / 2 - 150;
    const y = trayBounds.y - 200 - 5;
    trayWindow.setBounds({ x, y, width: 300, height: 200 });
  } else {
    // TODO:
    // 1. Сделать нормальное отображение под разные разрешения (Дэфолт поведение)
    // 2. Добавить возможность настроить в каком положении будет открываться приложение

    // Wayland fallback - позиционируем в правом нижнем углу
    const displays = screen.getAllDisplays();
    const primaryDisplay =
      displays.find((d) => d.bounds.x === 0 && d.bounds.y === 0) || displays[0];

    const x = primaryDisplay.bounds.width - 320;
    const y = primaryDisplay.bounds.height - 220;

    trayWindow.setBounds({ x, y, width: 300, height: 200 });
    trayWindow.show();
  }
}
