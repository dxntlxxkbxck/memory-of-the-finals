const {contextBridge, ipcRenderer} = require('electron');

// только конкретные операции
contextBridge.exposeInMainWorld('playersApi', {
    getPlayers: () => ipcRenderer.invoke('players:get'),

    addPlayer: (nickname) => {
        return ipcRenderer.invoke('players:add', nickname);
    },

    subscribe: (callback) => {
        const listener = (_event, players) => {
            callback(players);
        };

        ipcRenderer.on('players:changed', listener);

        return () => {
            ipcRenderer.removeListener('players:changed', listener);
        };
    },
});