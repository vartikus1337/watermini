import path from "node:path";
import { BrowserWindow, screen } from "electron";

export class TrayWindow extends BrowserWindow {
  constructor() {
    super({
      width: 300, // TODO: Поправить под вёрстку в дальнейшем
      height: 200,
      show: false,
      frame: false,
      resizable: true,
      movable: true,
      skipTaskbar: true,
      alwaysOnTop: true,
      webPreferences: {
        preload: path.join(__dirname, "preload.js"),
      },
    });
  }

  positionWindow(bounds: Electron.Rectangle) {
    if (bounds.width > 0 && bounds.height > 0) {
      // Normal positioning for Windows (X11?)
      const x = bounds.x + bounds.width / 2 - 150;
      const y = bounds.y - 200 - 5;
      this.setBounds({ x, y, width: 300, height: 200 });
    } else {
      // TODO:
      // 1. Сделать нормальное отображение под разные разрешения (Дэфолт поведение)
      // 2. Добавить возможность настроить в каком положении будет открываться приложение

      // Wayland fallback - позиционируем в правом нижнем углу
      const displays = screen.getAllDisplays();
      const primaryDisplay =
        displays.find((d) => d.bounds.x === 0 && d.bounds.y === 0) ||
        displays[0];

      const x = primaryDisplay.bounds.width - 320;
      const y = primaryDisplay.bounds.height - 220;

      this.setBounds({ x, y, width: 300, height: 200 });
    }

    this.show();
  }
}
