import '@fontsource-variable/manrope/wght.css';
import './styles/tokens.css';
import './style.css';
import './styles/overlay.css';

import {renderPlayers} from './ui.js';
import {createPlayersStore} from '../shared/players.js';
import {applyViewMode} from './view-mode.js';

applyViewMode();

const playerList = document.querySelector('#player-list');
const playerForm = document.querySelector('#player-form');
const nicknameInput = document.querySelector('#player-nickname');
const errorOutput = document.querySelector('#player-error')
const submitButton = document.querySelector('button[type="submit"]');

// создаем хранилище игроков
const playersStore = window.playersApi ?? createPlayersStore();

let receivedUpdate = false;
let isSubmitting = false;

function showError(message, error) {
  errorOutput.textContent = message;
  errorOutput.hidden = false;
  console.error(error);
}

const unsubscribe = playersStore.subscribe((players) => {
  receivedUpdate = true;
  renderPlayers(playerList, players);
});

window.addEventListener('beforeunload', unsubscribe, {once: true});

async function loadPlayers() {
  try {
    const players = await playersStore.getPlayers();

    // если получили обновление от другого окна, не перезаписываем
    if (!receivedUpdate) {
      renderPlayers(playerList, players);
    }
  } catch (error) {
    showError('Ошибка при загрузке игроков', error);
  }
}

loadPlayers();

playerForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  if (isSubmitting) {
    return;
  }
  
  const nickname = nicknameInput.value.trim();

  if (nickname.length === 0) {
    nicknameInput.value = '';
    nicknameInput.reportValidity();
    return;
  }

  isSubmitting = true;
  submitButton.disabled = true;
  errorOutput.hidden = true;

  try {
    await playersStore.addPlayer(nickname);
    playerForm.reset();
  } catch (error) {
    showError('Ошибка при добавлении игрока', error);
  } finally {
    isSubmitting = false;
    submitButton.disabled = false;
    nicknameInput.focus();
  }
});
