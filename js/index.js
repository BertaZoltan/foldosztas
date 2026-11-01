const mainPage = document.querySelector("#mainPage");
const gamePage = document.querySelector("#gamePage");
const playerName = document.querySelector("#name");
const selectedDifficulty = document.querySelector("#diff");
const startButton = document.querySelector("#start");
const gameContainer = document.querySelector("#gameContainer");

function handleStartButtonClick()
{
    if(isFormCorrect(playerName))
    {
        mainPage.hidden = true;
        gamePage.hidden = false;

        generateGame(selectedDifficulty.value, gameContainer);
    }

    // hiba jelzése
}

function handleFieldClick(event)
{
    console.log(event.target);
}


startButton.addEventListener('click', handleStartButtonClick);
gameContainer.addEventListener('click', handleFieldClick);