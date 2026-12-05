import {app, BrowserWindow, ipcMain} from 'electron';
import {fileURLToPath} from 'node:url';
import {createPlayersStore} from '../shared/players.js';

const APP_ORIGIN = 'http://127.0.0.1:5173';
const playersStore = createPlayersStore();

// принимает запросы от основной страницы приложения
function checkSender(event) {
    const frame = event.senderFrame;

    if (
        !frame ||
        frame !== event.sender.mainFrame ||
        new URL(frame.url).origin !== APP_ORIGIN
    ) {
        throw new Error('Источник запроса sixseven');
    }
}

// создаем окно
app.whenReady().then(async () => {
    ipcMain.handle('players:get', (event) => {
        checkSender(event);
        return playersStore.getPlayers();
    });

    ipcMain.handle('players:add', (event, nickname) => {
        checkSender(event);
        return playersStore.addPlayer(nickname);
    });

    // обновляем список на всех окнах
    playersStore.subscribe((players) => {
        for (const window of BrowserWindow.getAllWindows()) {
            if (!window.webContents.isDestroyed()) {
                window.webContents.send('players:changed', players);
            }
        }
    });

    const panelWindow = new BrowserWindow({
        width: 1100,
        height: 760,
        show: false,
        autoHideMenuBar: true,
        webPreferences: {
            preload: fileURLToPath(new URL('./preload.cjs', import.meta.url)),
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
