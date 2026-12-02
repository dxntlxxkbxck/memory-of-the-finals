// Перерисовка списка на основе текущих данных игроков
export function renderPlayers(playerList, players) {
    playerList.replaceChildren();

    if (players.length === 0) {
        const emptyState = document.createElement('li');
        emptyState.classList.add('empty-state');
        emptyState.textContent = 'Игроков пока нет';

        playerList.appendChild(emptyState);
        return;
    }

    for (const player of players) {
        const playerItem = document.createElement('li');
        playerItem.classList.add('player-item');
        playerItem.dataset.playerId = player.id;
        playerItem.textContent = player.nickname;

        playerList.appendChild(playerItem);
    }
}
