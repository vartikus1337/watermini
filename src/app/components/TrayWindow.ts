import path from "node:path";
import { BrowserWindow } from "electron";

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
}
