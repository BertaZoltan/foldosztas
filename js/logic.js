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

class Queue
{
    #array;

    constructor()
    {
        this.#array = [];
    }

    add(element)
    {
        this.#array.unshift(element);
    }

    remove()
    {
        return this.#array.pop();
    }

    isEmpty()
    {
        return this.#array.length === 0;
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

function checkValidity(gameContainer)
{
    for (let r = 0; r < map.getRows; r++)
    {
        for (let c = 0; c < map.getColumns; c++)
        {
            const cell = gameContainer.querySelector(`.col[data-row="${r}"][data-col="${c}"]`);
        
            cell.classList.remove("illegalCell");
        }
    }

    let blockWallsCorrect = checkBlockWallsValidity();

    if(areWallsConnected())
    {
        if(checkLandsValidity() && blockWallsCorrect)
        {
            return true;
        }
    }

    return false;

}

function areWallsConnected()
{
    let countBarrierCells = 0;
    let firstWall = undefined;

    map.getGrid.forEach((row, r) => row.forEach((cell, c) => {
        if(cell === "barrier")
        {
            countBarrierCells++;

            if(firstWall == undefined)
            {
                firstWall = [r, c];
            }
        }
    }));

    const connectedCount = startBarrierBFS(firstWall);

    return countBarrierCells === connectedCount && countBarrierCells != 1;
}

function startBarrierBFS(firstWall)
{
    let count = 1;

    let queue = new Queue();

    queue.add(firstWall);

    let visited = [];
    visited.push(firstWall);

    while(!queue.isEmpty())
    {
        const u = queue.remove();

        let neighbors = [];

        if(u[0] !== 0)
        {
            neighbors.push([u[0]-1, u[1]]);
        }

        if(u[0] !== map.getRows-1)
        {
            neighbors.push([u[0]+1, u[1]]);
        }

        if(u[1] !== 0)
        {
            neighbors.push([u[0], u[1]-1]);
        }

        if(u[1] !== map.getColumns-1)
        {
            neighbors.push([u[0], u[1]+1]);
        }

        neighbors.forEach(cell => {

            if(map.getGrid[cell[0]][cell[1]] === "barrier" && !includesElement(visited, [cell[0], cell[1]]))
            {
                count++;

                visited.push([cell[0], cell[1]]);

                queue.add([cell[0], cell[1]]);
            }

        });
    }


    return count;
}

function checkLandsValidity()
{
    let isValid = true;
    map.getGrid.forEach((row, r) => row.forEach((cell, c) => {

        if(cell instanceof House)
        {
            const landCount = startLandBFS(r, c);

            if(landCount < cell.personCount)
            {
                markCellAsInvalid(r, c);
                isValid = false;
            }

            if(landCount > cell.personCount)
            {
                markCellAsInvalid(r, c);
                isValid = false;
            }
        }

    }));

    return isValid;
}

function startLandBFS(x, y)
{
    let count = 1;

    let queue = new Queue();

    queue.add([x, y]);

    let visited = [];
    visited.push([x,y]);

    while(!queue.isEmpty())
    {
        const u = queue.remove();

        let neighbors = [];

        if(u[0] !== 0)
        {
            neighbors.push([u[0]-1, u[1]]);
        }

        if(u[0] !== map.getRows-1)
        {
            neighbors.push([u[0]+1, u[1]]);
        }

        if(u[1] !== 0)
        {
            neighbors.push([u[0], u[1]-1]);
        }

        if(u[1] !== map.getColumns-1)
        {
            neighbors.push([u[0], u[1]+1]);
        }

        neighbors.forEach(cell => {

            if(map.getGrid[cell[0]][cell[1]] !== "barrier" && !includesElement(visited, [cell[0], cell[1]]))
            {
                count++;

                visited.push([cell[0], cell[1]]);

                queue.add([cell[0], cell[1]]);
            }

        });
    }


    return count;
}

function includesElement(array, coord)
{
    for (const c of array) {
        if (c[0] === coord[0] && c[1] === coord[1]) {
            return true;
        }
    }
    return false;
}

function checkBlockWallsValidity()
{
    let isValid = true;
    for(let i = 0;i<map.getRows-1; i++)
    {
        for(let j = 0;j<map.getColumns-1;j++)
        {
            
            if(map.getGrid[i][j] === "barrier" && map.getGrid[i+1][j] === "barrier" && map.getGrid[i][j+1] === "barrier" && map.getGrid[i+1][j+1] === "barrier")
            {
                
                markCellAsInvalid(i, j);
                markCellAsInvalid(i+1, j);
                markCellAsInvalid(i, j+1);
                markCellAsInvalid(i+1, j+1);
                isValid = false;
            }
        }
    }

    return isValid;
    
}