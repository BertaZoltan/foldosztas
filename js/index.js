const mainPage = document.querySelector("#mainPage");
const gamePage = document.querySelector("#gamePage");
const gameContainer = document.querySelector("#gameContainer");
const playerName = document.querySelector("#name");
const selectedDifficulty = document.querySelector("#diff");
const startButton = document.querySelector("#start");

function handleStartButtonClick()
{
    if(isFormCorrect(playerName))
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
            }
            else if(map.getGrid[x][y] === "barrier")
            {
                map.getGrid[x][y] = "grass";
                cell.innerHTML = `<img src="/media/grass.png">`;
            }
        }
    }
}

function handleFieldRightClick(event)
{
    event.preventDefault();

    if(event.target.matches("img"))
    {
        event.target.classList.toggle("kijelolve");
    }
}


startButton.addEventListener('click', handleStartButtonClick);
gameContainer.addEventListener('click', handleFieldLeftClick);
gameContainer.addEventListener('contextmenu', handleFieldRightClick);