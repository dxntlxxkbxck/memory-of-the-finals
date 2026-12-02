import {app, BrowserWindow} from 'electron';

// создаем окно
app.whenReady().then(async () => {
    const panelWindow = new BrowserWindow({
        width: 1100,
        height: 760,
        show: false,
        autoHideMenuBar: true,
        webPreferences: {
            nodeIntegration: false,
            contextIsolation: true,
            sandbox: true,
        },
    });

    // показываем окно, как будет готово
    panelWindow.once('ready-to-show', () => {
        panelWindow.show();
    });

    await panelWindow.loadURL('http://127.0.0.1:5173/');
}).catch((error) => {
    console.error('Ошибка: ', error);
    app.quit();
});

// закрываем приложение, когда все окна закрыты
app.on('window-all-closed', () => {
    app.quit();
});