import { app, BrowserWindow, ipcMain } from 'electron';
import * as path from 'path';
import { WindowManager } from './windowManager';
import { registerTemplateHandlers } from './ipc/templateHandler';
import { registerComponentHandlers } from './ipc/componentHandler';
import { registerProjectHandlers } from './ipc/projectHandler';

let windowManager: WindowManager;

function createWindow() {
  if (windowManager?.getMainWindow()) {
    console.log('Window already exists');
    return;
  }

  windowManager = new WindowManager();
  const mainWindow = windowManager.createMainWindow();

  if (mainWindow) {
    console.log('NODE_ENV:', process.env.NODE_ENV);
    const url =
      process.env.NODE_ENV === 'development'
        ? 'http://localhost:5174'
        : path.join(__dirname, '../renderer/index.html');
    console.log('Loading URL:', url);

    if (process.env.NODE_ENV === 'development') {
      mainWindow.loadURL('http://localhost:5175').catch((err) => {
        console.error('Failed to load URL:', err);
      });
      mainWindow.webContents.openDevTools();
    } else {
      mainWindow
        .loadFile(path.join(__dirname, '../renderer/index.html'))
        .catch((err) => {
          console.error('Failed to load file:', err);
        });
    }

    mainWindow.webContents.on('did-finish-load', () => {
      console.log('Page loaded successfully');
    });

    mainWindow.webContents.on(
      'did-fail-load',
      (_errorCode, errorDescription, validatedURL) => {
        console.error(
          'Failed to load:',
          _errorCode,
          errorDescription,
          validatedURL,
        );
      },
    );
  }

  mainWindow?.on('closed', () => {
    console.log('Window closed');
  });
}

app.whenReady().then(() => {
  console.log('App is ready');
  createWindow();

  registerTemplateHandlers(ipcMain);
  registerComponentHandlers(ipcMain);
  registerProjectHandlers(ipcMain);

  app.on('activate', () => {
    console.log(
      'App activated, windows:',
      BrowserWindow.getAllWindows().length,
    );
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  console.log('All windows closed');
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
