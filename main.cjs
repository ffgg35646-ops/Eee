'use strict';

const { app, BrowserWindow, dialog, session } = require('electron');
const path = require('path');
const fs = require('fs');

const portableRoot = process.env.PORTABLE_EXECUTABLE_DIR || path.dirname(process.execPath);
const dataDirectory = path.join(portableRoot, 'EEE-Data');

try {
  fs.mkdirSync(dataDirectory, { recursive: true });
  app.setPath('userData', dataDirectory);
} catch (error) {
  // Keep Electron's default profile if the portable drive is read-only.
}

app.disableHardwareAcceleration();
app.commandLine.appendSwitch('disable-background-networking');
app.commandLine.appendSwitch('disable-component-update');
app.commandLine.appendSwitch('disable-features', 'AutofillServerCommunication');

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1360,
    height: 900,
    minWidth: 900,
    minHeight: 620,
    show: false,
    autoHideMenuBar: true,
    backgroundColor: '#f4f7fb',
    title: 'EEE Clothing POS',
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: true,
      spellcheck: false
    }
  });

  // The POS is intentionally local-only. Block network navigation and requests.
  mainWindow.webContents.on('will-navigate', (event, url) => {
    if (!url.startsWith('file://')) event.preventDefault();
  });

  session.defaultSession.webRequest.onBeforeRequest((details, callback) => {
    const isNetwork = /^https?:/i.test(details.url);
    callback({ cancel: isNetwork });
  });

  mainWindow.loadFile(path.join(__dirname, 'index.html'));
  mainWindow.once('ready-to-show', () => mainWindow.show());
  mainWindow.on('closed', () => { mainWindow = null; });
}

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => app.quit());

process.on('uncaughtException', (error) => {
  try {
    dialog.showErrorBox('EEE Clothing POS', 'حدث خطأ غير متوقع. أعد فتح البرنامج بعد أخذ نسخة احتياطية.\n\n' + error.message);
  } finally {
    app.quit();
  }
});
