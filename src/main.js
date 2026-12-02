import '@fontsource-variable/manrope/wght.css';
import './styles/tokens.css';
import './style.css';

const playerList = document.querySelector('#player-list');

const emptyState = document.createElement('li');
emptyState.classList.add('empty-state');
emptyState.textContent = 'Игроков пока нет';

playerList.appendChild(emptyState);