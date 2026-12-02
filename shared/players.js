export function createPlayersStore() {
    const players = [];
    const listeners = new Set();

    // возвращаем копию массива игроков
    function getPlayers() {
        return structuredClone(players);
    }

    // добавление игрока
    function addPlayer(nickname) {
        if (typeof nickname !== 'string') {
            throw new Error('Ник должен быть строкой');
        }

        const trimmedNickname = nickname.trim();

        if (trimmedNickname.length === 0 || trimmedNickname.length > 64) {
            throw new Error('Введите ник до 64 символов');
        }

        players.push({
            id: crypto.randomUUID(),
            nickname: trimmedNickname,
        });

        // подписка на изменения
        for (const listener of listeners) {
            listener(getPlayers());
        }

        return getPlayers();

    }

    // вызов функции при изменениях
    function subscribe(listener) {
        listeners.add(listener);
        return () => listeners.delete(listener);
    }

    return {getPlayers, addPlayer, subscribe};
}
