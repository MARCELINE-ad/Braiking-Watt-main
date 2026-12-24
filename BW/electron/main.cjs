
const { app, BrowserWindow } = require('electron')

// Создание главного окна Breaking Watt
function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 1000,
    minHeight: 650,
    title: 'Breaking Watt',
    backgroundColor: '#11253c',
    autoHideMenuBar: true,

    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: true,
    },
  })

  // Загружаем React-приложение из Vite
  mainWindow.loadURL('http://localhost:5173/')
}

// Запуск после инициализации Electron
app.whenReady().then(() => {
  createWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow()
    }
  })
})

// Закрываем приложение вместе с окном
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})
