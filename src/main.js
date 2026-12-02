import '@fontsource-variable/manrope/wght.css';
import './styles/tokens.css';
import './style.css';

import { renderPlayers } from './ui.js';

const playerList = document.querySelector('#player-list');
const playerForm = document.querySelector('#player-form');
const nicknameInput = document.querySelector('#player-nickname');

// Пока храним игроков в памяти
const players = [];

renderPlayers(playerList, players);

// Добавление игрока при отправке формы.
playerForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const nickname = nicknameInput.value.trim();

  if (nickname.length === 0) {
    nicknameInput.value = '';
    nicknameInput.reportValidity();
    return;
  }

  players.push({
    id: crypto.randomUUID(),
    nickname: nickname,
  });

  renderPlayers(playerList, players);

  playerForm.reset();
  nicknameInput.focus();
});
