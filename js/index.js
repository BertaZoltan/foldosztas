const mainPage = document.querySelector("#mainPage");
const gamePage = document.querySelector("#gamePage");
const gameContainer = document.querySelector("#gameContainer");
const playerName = document.querySelector("#name");
const selectedDifficulty = document.querySelector("#diff");
const startButton = document.querySelector("#start");
const formProblems = document.querySelector("#formProblems");
const rulesButton = document.querySelector("#rulesButton");
const rulesBox = document.querySelector("#rulesBox");

function isFormCorrect()
{
    formProblems.innerHTML = "";
    if(playerName.value.trim() == "")
    {
        formProblems.innerHTML += `<li>Név nem megfelelő!</li>`;
        return false;
    }

    if(selectedDifficulty.value == "")
    {
        formProblems.innerHTML += `<li>Válasszon egy nehézségi szintet!!</li>`;
        return false;
    }
    return true;
}

function handleStartButtonClick()
{
    if(isFormCorrect())
    {
        mainPage.hidden = true;
        gamePage.hidden = false;

        // showGamePage();

        generateGame(selectedDifficulty.value, gameContainer);
    }

    // hiba jelzése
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
                checkValidity(gameContainer);
            }
            else if(map.getGrid[x][y] === "barrier")
            {
                map.getGrid[x][y] = "grass";
                cell.innerHTML = `<img src="/media/grass.png">`;
                checkValidity(gameContainer);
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

function markCellAsInvalid(x, y)
{
    const cell = document.querySelector(`.col[data-row="${x}"][data-col="${y}"]`);

    cell.classList.add("illegalCell");
}

rulesButton.addEventListener('click', () => rulesBox.hidden = !rulesBox.hidden);
startButton.addEventListener('click', handleStartButtonClick);
gameContainer.addEventListener('click', handleFieldLeftClick);
gameContainer.addEventListener('contextmenu', handleFieldRightClick);