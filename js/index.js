import { Stopwatch } from './timer.js';
import { GameMap, House, easyMap, mediumMap, hardMap } from './state.js';
import { generateGrid } from './generators.js';
import { checkValidity } from './logic.js';

const mainPage = document.querySelector("#mainPage");
const gamePage = document.querySelector("#gamePage");
const gameContainer = document.querySelector("#gameContainer");
const playerName = document.querySelector("#name");
const selectedDifficulty = document.querySelector("#diff");
const startButton = document.querySelector("#start");
const formProblems = document.querySelector("#formProblems");
const rulesButton = document.querySelector("#rulesButton");
const rulesBox = document.querySelector("#rulesBox");
const timerDisplay = document.querySelector("#timerDisplay");
const victoryPage = document.querySelector("#victoryPage");
const mainPageButton = document.querySelector("#mainPageButton");
const playerDisplay = document.querySelector("#playerDisplay");
const difficultyDisplay = document.querySelector("#difficultyDisplay");
const victoryMessage = document.querySelector("#victoryMessage");

const stopwatch = new Stopwatch((timeString) => {
    timerDisplay.textContent = timeString;
});

const mapType = {
    easy: easyMap,
    medium: mediumMap,
    hard: hardMap
};

let map = null;

function isFormCorrect()
{
    let isEverythingCorrect = true;
    formProblems.innerHTML = "";
    if(playerName.value.trim() == "")
    {
        formProblems.innerHTML += `<li>Név nem megfelelő!</li>`;
        isEverythingCorrect = false;
    }

    if(selectedDifficulty.value == "")
    {
        formProblems.innerHTML += `<li>Válasszon egy nehézségi szintet!!</li>`;
        isEverythingCorrect = false;
    }
    return isEverythingCorrect;
}

function handleStartButtonClick()
{
    if(!isFormCorrect())
    {
        return;
    }

    mainPage.hidden = true;
    gamePage.hidden = false;

    const mapPreset = mapType[selectedDifficulty.value];

    map = new GameMap(mapPreset.rows, mapPreset.columns, mapPreset.map.map(row => [...row]));

    gameContainer.innerHTML = generateGrid(map.grid);

    playerDisplay.innerHTML = playerName.value;
    difficultyDisplay.innerHTML = selectedDifficulty.querySelector("option:checked").innerHTML;

    stopwatch.reset();
    stopwatch.start();
}

function handleFieldLeftClick(event)
{
    if(event.button !== 0 || !event.target.matches("img"))
    {
        return;
    }
    
    const cell = event.target.closest(".col");

    const x = parseInt(cell.dataset.row);
    const y = parseInt(cell.dataset.col);

    if(map.grid[x][y] === "grass")
    {
        map.setCell(x, y, "barrier");
        cell.innerHTML = `<img src="/media/barrier.png">`;

        if(checkValidity(map, gameContainer))
        {
            handleVictory();
        }
    }
    else if(map.grid[x][y] === "barrier")
    {
        map.setCell(x, y, "grass");
        cell.innerHTML = `<img src="/media/grass.png">`;
        
        if(checkValidity(map, gameContainer))
        {
            handleVictory();
        }
    }
        
}

function handleFieldRightClick(event)
{
    event.preventDefault();

    const cell = event.target.closest(".col");

    const x = parseInt(cell.dataset.row);
    const y = parseInt(cell.dataset.col);

    if(event.target.matches("img") && !(map.grid[x][y] instanceof House))
    {
        cell.classList.toggle("marked");
    }
}

function handleVictory()
{
    stopwatch.pause();

    gamePage.hidden = true;
    victoryPage.hidden = false;

    victoryMessage.innerHTML = `Gratulálok! Befejezési idő: ${stopwatch.formattedTime}`;
}

rulesButton.addEventListener('click', () => rulesBox.hidden = !rulesBox.hidden);
startButton.addEventListener('click', handleStartButtonClick);
gameContainer.addEventListener('click', handleFieldLeftClick);
gameContainer.addEventListener('contextmenu', handleFieldRightClick);
mainPageButton.addEventListener('click', () => {
    victoryPage.hidden = true; mainPage.hidden = false;
});