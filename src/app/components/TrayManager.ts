import path from "node:path";
import { app, BrowserWindow, Menu, nativeImage, Tray } from "electron";

export class TrayManager {
  private tray: Tray | null = null;
  private mainWindow: BrowserWindow;
  private currentIcon: "white" | "black" = "white";
  private strategyPosition: null | ((window: BrowserWindow) => void) = null;

  constructor(
    mainWindow: BrowserWindow,
    strategyPosition?: (window: BrowserWindow) => void,
  ) {
    this.strategyPosition = strategyPosition;
    this.mainWindow = mainWindow;
  }

  // Метод для получения пути к иконке
  private getIconPath(color: "white" | "black" = "white"): string {
    const iconName = color === "white" ? "icon-white.png" : "icon-black.png";
    return path.join(__dirname, "../../src/assets/tray", iconName);
  }

  // Метод для создания/обновления иконки
  private createTrayIcon(color: "white" | "black"): void {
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
      this.setupTrayEvents();
    }

    this.currentIcon = color;
  }

  // Настройка событий и контекстного меню
  private setupTrayEvents(): void {
    if (!this.tray) return;

    const contextMenu = Menu.buildFromTemplate([
      {
        label: "Сменить иконку",
        click: () => {
          this.switchIcon();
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

    this.tray.setToolTip("Водичка");
    this.tray.setContextMenu(contextMenu);

    this.tray.on("click", () => {
      if (this.mainWindow.isVisible()) {
        this.mainWindow.hide();
      } else {
        if (this.strategyPosition) {
          this.strategyPosition(this.mainWindow);
        }
        this.mainWindow.show();
      }
    });
  }

  public getBounds() {
    return this.tray.getBounds();
  }

  // Публичные методы для управления иконками

  public createTray(initialColor: "white" | "black" = "white"): void {
    this.createTrayIcon(initialColor);
  }

  public switchIcon(): void {
    const newColor = this.currentIcon === "white" ? "black" : "white";
    this.setIcon(newColor);
  }

  public setIcon(color: "white" | "black"): void {
    this.createTrayIcon(color);
  }

  public getCurrentIcon(): "white" | "black" {
    return this.currentIcon;
  }

  public destroyTray(): void {
    if (this.tray) {
      this.tray.destroy();
      this.tray = null;
    }
  }
}
