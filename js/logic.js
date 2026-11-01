class GameMap
{
    #rows;
    #columns;
    #grid;

    constructor(rows, cols, grid)
    {
        this.#rows = rows;
        this.#columns = cols;
        this.#grid = grid;
    }

    generateMap(gameContainer)
    {
        let fullHTML = "";
        gameContainer.innerHTML = "";

        for(let i = 0;i<this.#rows;i++)
        {
            let rowHTML = `<div class="row g-0" id="sor${i}">`;

            for(let j = 0;j<this.#columns;j++)
            {

                if(this.#grid[i][j] === "grass")
                {
                    rowHTML += `<div class="col"><img src="/media/grass.png"></div>`;
                }
                else if(this.#grid[i][j] instanceof House)
                {
                    rowHTML += `<div class="col g-col-0 justify-content-center"><img src="/media/house_${this.#grid[i][j].personCount}.png"></div>`;
                }

            }
            rowHTML += `</div>`;
            fullHTML += rowHTML;
        }

        gameContainer.innerHTML = fullHTML;
    }
}



function isFormCorrect(name)
{
    return true;
}

function generateGame(difficulty, gameContainer)
{
    if(difficulty === "easy")
    {

        const map = new GameMap(easyMap.rows, easyMap.columns, easyMap.map);
        map.generateMap(gameContainer);

    }
    else if(difficulty === "medium")
    {
        const map = new GameMap(mediumMap.rows, mediumMap.columns, mediumMap.map);
        map.generateMap(gameContainer);
    }
    else
    {
        const map = new GameMap(hardMap.rows, hardMap.columns, hardMap.map);
        map.generateMap(gameContainer);
    }
    
}