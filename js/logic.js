let map;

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

    get getGrid() {
        return this.#grid;
    }

    get getRows() {
        return this.#rows;
    }

    get getColumns() {
        return this.#columns;
    }

    generateMap(gameContainer)
    {
        gameContainer.innerHTML = generateGrid(this.#grid);
    }
}

function generateGame(difficulty, gameContainer)
{
    if(difficulty === "easy")
    {

        map = new GameMap(easyMap.rows, easyMap.columns, easyMap.map.map(row => [...row]));
        map.generateMap(gameContainer);

    }
    else if(difficulty === "medium")
    {
        map = new GameMap(mediumMap.rows, mediumMap.columns, mediumMap.map.map(row => [...row]));
        map.generateMap(gameContainer);
    }
    else
    {
        map = new GameMap(hardMap.rows, hardMap.columns, hardMap.map.map(row => [...row]));
        map.generateMap(gameContainer);
    }
    
}

function checkValidity(x, y)
{
    checkWallsValidity(x, y)
}

function checkWallsValidity(x, y)
{
    
}