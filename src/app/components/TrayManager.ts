import path from "node:path";
import { app, Menu, nativeImage, Tray } from "electron";

interface TrayManagerOptions {
  /** Callback when icon in tray is clicked */
  onIconClick: () => void;
}

export class TrayManager {
  private tray: Tray | null;
  private currentIcon: "white" | "black" = "white";

  constructor({ onIconClick }: TrayManagerOptions) {
    this.createTrayIcon("white");
    this.tray.on("click", onIconClick);
    this.setTooltip("Water init");
  }

  /** Method for creating/updating the badge */
  private createTrayIcon(color: "white" | "black") {
    const iconPath = this.getIconPath(color);
    const image = nativeImage.createFromPath(iconPath);

    const resizedImage = image.resize({
      width: 16,
      height: 16,
    });

    if (this.tray) {
      this.tray.setImage(resizedImage);
    } else {
      this.tray = new Tray(resizedImage);
      this.createContextMenu();
    }

    this.currentIcon = color;
  }

  private getIconPath(color: "white" | "black" = "white"): string {
    const iconName = color === "white" ? "icon-white.png" : "icon-black.png";
    return path.join(__dirname, "../../src/assets/tray", iconName);
  }

  /** Setting up events and context menu */
  private createContextMenu() {
    if (!this.tray) return;

    const contextMenu = Menu.buildFromTemplate([
      {
        label: "Сменить иконку",
        click: () => {
          this.createTrayIcon(this.currentIcon === "white" ? "black" : "white");
        },
      },
      { type: "separator" },
      {
        label: "Выход",
        click: () => {
          app.quit();
        },
      },
    ]);

    this.tray.setContextMenu(contextMenu);
  }

  setTooltip(tooltip: string) {
    if (!this.tray) return;
    this.tray.setToolTip(tooltip);
  }

  getBounds() {
    if (!this.tray) return;
    return this.tray.getBounds();
  }

  destroyTray() {
    if (!this.tray) return;
    this.tray.destroy();
    this.tray = null;
  }
}
