function isFormCorrect(name)
{
    return true;
}

function generateGame(difficulty, gameContainer)
{
    if(difficulty === "easy")
    {
        easyMap.generateMap(gameContainer);
    }
    
}