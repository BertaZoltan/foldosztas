import { Stopwatch } from './timer.js';
import { GameMap, House, easyMap, mediumMap, hardMap } from './state.js';
import { generateGrid } from './generators.js';
import { checkValidity } from './logic.js';
import {getAllSaves, saveGameState, restoreGameMap, deleteSave} from './storage.js';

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
const saveButton = document.querySelector("#saveButton");
const savesButton = document.querySelector("#savesButton");
const savesPage = document.querySelector("#savesPage");

const stopwatch = new Stopwatch((timeString) => {
    timerDisplay.textContent = timeString;
});

const mapType = {
    easy: easyMap,
    medium: mediumMap,
    hard: hardMap
};

let map = null;

let isDrawing = null;

let drawMode = null;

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

function handleFieldLeftButtonDown(event)
{
    if(event.buttons !== 1 || !event.target.matches("img"))
    {
        return;
    }
    
    const cell = event.target.closest(".col");

    const x = parseInt(cell.dataset.row);
    const y = parseInt(cell.dataset.col);

    if (map.grid[x][y] instanceof House)
    {
        return;
    }

    isDrawing = true;
    drawMode = (map.grid[x][y] === "grass") ? "barrier" : "grass";

    map.setCell(x, y, drawMode);
    event.target.src = `/media/${drawMode}.png`;

    if(checkValidity(map, gameContainer))
    {
        handleVictory();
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

function handleMouseOverField(event)
{
    if(!isDrawing)
    {
        return;
    }

    const cell = event.target.closest(".col");

    const x = parseInt(cell.dataset.row);
    const y = parseInt(cell.dataset.col);

    if (map.grid[x][y] instanceof House)
    {
        return;
    }

    map.setCell(x, y, drawMode);
    event.target.src = `/media/${drawMode}.png`;

    if(checkValidity(map, gameContainer))
    {
        handleVictory();
    }
}

function handleVictory()
{
    stopwatch.pause();

    gamePage.hidden = true;
    victoryPage.hidden = false;

    victoryMessage.innerHTML = `Gratulálok! Befejezési idő: ${stopwatch.formattedTime}`;
}

function handleSaveButtonClick()
{
    stopwatch.pause();

    saveGameState(playerName.value, selectedDifficulty.value, stopwatch.elapsedSeconds, map);

    stopwatch.start();
}

function handleSavesButtonClick()
{
    loadAllSaves();
    rulesBox.hidden = true;
    savesPage.hidden = false;
}

function loadAllSaves()
{
    const savedGames= getAllSaves();

    if (savedGames.length === 0)
    {
        savesPage.innerHTML = `<p>Nincsenek mentett játékállások.</p>`;
        return;
    }

    savesPage.innerHTML = `<ul>
    ${savedGames.map(save => `<li>
                                    <span>
                                        <strong>${save.name}</strong> — ${save.difficulty} (${Math.floor(save.elapsed / 60)}p ${save.elapsed % 60}mp)
                                    </span>
                                    <div>
                                        <button class="load-save-button" data-id="${save.id}">Betöltés</button>
                                        <button class="delete-save-button" data-id="${save.id}">Törlés</button>
                                    </div>
                                </li>`)}
                            </ul>`;
}

function handleLoadSaveClick(event)
{
    if (event.target.classList.contains('load-save-button'))
    {
        const saveId = event.target.dataset.id;
        const savedGames = getAllSaves();
        const targetSave = savedGames.find(s => s.id === saveId);

        if (!targetSave)
        {
            return;
        }

        playerName.value = targetSave.name;
        playerDisplay.textContent = targetSave.name;
        difficultyDisplay.textContent = targetSave.difficulty;

        map = restoreGameMap(targetSave.map);
        gameContainer.innerHTML = generateGrid(map.grid);

        stopwatch.setTime(targetSave.elapsed);
        stopwatch.start();

        mainPage.hidden = true;
        gamePage.hidden = false;
    }

    if (event.target.classList.contains('delete-save-button'))
    {
        const saveId = event.target.dataset.id;
        deleteSave(saveId);
        loadAllSaves();
    }
}

rulesButton.addEventListener('click', () => rulesBox.hidden = !rulesBox.hidden);
startButton.addEventListener('click', handleStartButtonClick);
gameContainer.addEventListener('dragstart', (e) => e.preventDefault());
gameContainer.addEventListener('mousedown', handleFieldLeftButtonDown);
gameContainer.addEventListener('mouseover', handleMouseOverField);
gameContainer.addEventListener('contextmenu', handleFieldRightClick);
saveButton.addEventListener('click', handleSaveButtonClick);
savesButton.addEventListener('click', handleSavesButtonClick);
savesPage.addEventListener('click', handleLoadSaveClick)
mainPageButton.addEventListener('click', () => {
    victoryPage.hidden = true;
    mainPage.hidden = false;
});

window.addEventListener('mouseup', () => {
    isDrawing = false;
    drawMode = null;
});