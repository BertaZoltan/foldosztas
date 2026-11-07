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

const stopwatch = new Stopwatch((timeString) => {
    timerDisplay.textContent = timeString;
});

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
    if(isFormCorrect())
    {
        mainPage.hidden = true;
        gamePage.hidden = false;

        generateGame(selectedDifficulty.value, gameContainer);

        playerDisplay.innerHTML = playerName.value;
        difficultyDisplay.innerHTML = selectedDifficulty.querySelector("option:checked").innerHTML;

        stopwatch.reset();
        stopwatch.start();
    }
}

function handleFieldLeftClick(event)
{
    if(event.button === 0)
    {
        if(event.target.matches("img"))
        {
            let cell = event.target.closest(".col");

            const x = parseInt(cell.dataset.row);
            const y = parseInt(cell.dataset.col);

            if(map.getGrid[x][y] === "grass")
            {
                map.getGrid[x][y] = "barrier";
                cell.innerHTML = `<img src="/media/barrier.png">`;

                if(checkValidity(gameContainer))
                {
                    handleVictory();
                }
            }
            else if(map.getGrid[x][y] === "barrier")
            {
                map.getGrid[x][y] = "grass";
                cell.innerHTML = `<img src="/media/grass.png">`;
                
                if(checkValidity(gameContainer))
                {
                    handleVictory();
                }
            }
        }
    }
}

function handleFieldRightClick(event)
{
    event.preventDefault();

    let cell = event.target.closest(".col");

    const x = parseInt(cell.dataset.row);
    const y = parseInt(cell.dataset.col);

    if(event.target.matches("img") && !(map.getGrid[x][y] instanceof House))
    {
        cell.classList.toggle("kijelolve");
    }
}

function handleVictory()
{
    stopwatch.pause();

    const finalTime = stopwatch.formattedTime;
    const finalSeconds = stopwatch.elapsedSeconds;


    gamePage.hidden = true;
    victoryPage.hidden = false;

    const victoryMessage = document.querySelector("#victoryMessage");

    victoryMessage.innerHTML = `Gratulálok! Befejezési idő: ${finalTime}`;
}

function markCellAsInvalid(x, y)
{
    const cell = document.querySelector(`.col[data-row="${x}"][data-col="${y}"]`);

    cell.classList.add("illegalCell");
}

rulesButton.addEventListener('click', () => rulesBox.hidden = !rulesBox.hidden);
startButton.addEventListener('click', handleStartButtonClick);
gameContainer.addEventListener('click', handleFieldLeftClick);
gameContainer.addEventListener('contextmenu', handleFieldRightClick);
mainPageButton.addEventListener('click', () => {victoryPage.hidden = true; mainPage.hidden = false;});