import { app } from "electron";
import started from "electron-squirrel-startup";
import { onReady } from "./lifecycle";

// Обработчик установки/удаления/обновления. ТОЛЬКО на Windows
// Handle creating/removing shortcuts on Windows when installing/uninstalling.
if (started) {
  app.quit();
}

app.whenReady().then(onReady);

// const createWindow = () => {
//   // ipcMain.on('switch-tray-icon', )

//   // Create the browser window.
//   // const mainWindow = new BrowserWindow({
//   //   width: 800,
//   //   height: 600,
//   //   webPreferences: {
//   //     preload: path.join(__dirname, 'preload.js'),
//   //   },
//   // });

//   // // and load the index.html of the app.
//   // if (MAIN_WINDOW_VITE_DEV_SERVER_URL) {
//   //   mainWindow.loadURL(MAIN_WINDOW_VITE_DEV_SERVER_URL);
//   // } else {
//   //   mainWindow.loadFile(path.join(__dirname, `../renderer/${MAIN_WINDOW_VITE_NAME}/index.html`));
//   // }

//   // Open the DevTools.
//   // mainWindow.webContents.openDevTools();

//   // Создаем менеджер трея

//   // Обработка закрытия окна (скрываем вместо закрытия)
//   // mainWindow.on('close', (event) => {
//   //   if (!app.isHidden) {
//   //     event.preventDefault();
//   //     mainWindow.close();
//   //   }
//   //   return false;
//   // });

//   // Обработка сворачивания в трей
//   // mainWindow.on('minimize', () => {
//   //   mainWindow.hide();
//   // });

//   // return mainWindow;
// };

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
// Some APIs can only be used after this event occurs.
// app.on('ready', ready);

// // Quit when all windows are closed, except on macOS. There, it's common
// // for applications and their menu bar to stay active until the user quits
// // explicitly with Cmd + Q.
// app.on('window-all-closed', () => {
//   if (process.platform !== 'darwin') {
//     app.quit();
//   }
// });

// app.on('activate', () => {
//   // On OS X it's common to re-create a window in the app when the
//   // dock icon is clicked and there are no other windows open.
//   if (BrowserWindow.getAllWindows().length === 0) {
//     // createWindow();
//   }
// });

// In this file you can include the rest of your app's specific main process
// code. You can also put them in separate files and import them here.

// IPC обработчики для управления tray из рендерера

// обработка событий жизненного цикла приложения
//app.on('ready') - создает окно когда Electron готов
//app.on('window-all-closed') - завершает приложение при закрытии всех окон (кроме macOS)
//app.on('activate') - воссоздает окно на macOS при клике на док-иконку
