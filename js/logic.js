import {House} from './state.js';
import {Queue} from './utils.js';
import { markCellAsInvalid, clearErrors } from './generators.js';

export function checkValidity(map, gameContainer)
{
    clearErrors(gameContainer);

    let blockWallsCorrect = checkBlockWallsValidity(map, gameContainer);

    if(areWallsConnected(map))
    {
        if(checkLandsValidity(map, gameContainer) && blockWallsCorrect)
        {
            return true;
        }
    }

    return false;
}

function areWallsConnected(map)
{
    let countBarrierCells = 0;
    let firstWall = undefined;

    map.grid.forEach((row, r) => row.forEach((cell, c) => {
        if(cell === "barrier")
        {
            countBarrierCells++;

            if(firstWall == undefined)
            {
                firstWall = [r, c];
            }
        }
    }));

    const connectedCount = startBFS(map, firstWall[0], firstWall[1], (cell) => cell === "barrier");

    return countBarrierCells === connectedCount && countBarrierCells != 1;
}

function startBFS(map, x, y, condition)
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

        if(u[0] !== map.rows-1)
        {
            neighbors.push([u[0]+1, u[1]]);
        }

        if(u[1] !== 0)
        {
            neighbors.push([u[0], u[1]-1]);
        }

        if(u[1] !== map.columns-1)
        {
            neighbors.push([u[0], u[1]+1]);
        }

        neighbors.forEach(cell => {

            if(condition(map.grid[cell[0]][cell[1]]) && !includesElement(visited, [cell[0], cell[1]]))
            {
                count++;

                visited.push([cell[0], cell[1]]);

                queue.add([cell[0], cell[1]]);
            }

        });
    }


    return count;
}

function startBarrierBFS(map, firstWall)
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

        if(u[0] !== map.rows-1)
        {
            neighbors.push([u[0]+1, u[1]]);
        }

        if(u[1] !== 0)
        {
            neighbors.push([u[0], u[1]-1]);
        }

        if(u[1] !== map.columns-1)
        {
            neighbors.push([u[0], u[1]+1]);
        }

        neighbors.forEach(cell => {

            if(map.grid[cell[0]][cell[1]] === "barrier" && !includesElement(visited, [cell[0], cell[1]]))
            {
                count++;

                visited.push([cell[0], cell[1]]);

                queue.add([cell[0], cell[1]]);
            }

        });
    }


    return count;
}

function checkLandsValidity(map, gameContainer)
{
    let isValid = true;
    map.grid.forEach((row, r) => row.forEach((cell, c) => {

        if(cell instanceof House)
        {
            const landCount = startBFS(map, r, c, (cell) => cell !== "barrier");

            if(landCount < cell.personCount)
            {
                markCellAsInvalid(gameContainer, r, c);
                isValid = false;
            }

            if(landCount > cell.personCount)
            {
                markCellAsInvalid(gameContainer, r, c);
                isValid = false;
            }
        }

    }));

    return isValid;
}

function startLandBFS(map, x, y)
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

        if(u[0] !== map.rows-1)
        {
            neighbors.push([u[0]+1, u[1]]);
        }

        if(u[1] !== 0)
        {
            neighbors.push([u[0], u[1]-1]);
        }

        if(u[1] !== map.columns-1)
        {
            neighbors.push([u[0], u[1]+1]);
        }

        neighbors.forEach(cell => {

            if(map.grid[cell[0]][cell[1]] !== "barrier" && !includesElement(visited, [cell[0], cell[1]]))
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

function checkBlockWallsValidity(map, gameContainer)
{
    let isValid = true;
    for(let i = 0;i<map.rows-1; i++)
    {
        for(let j = 0;j<map.columns-1;j++)
        {
            
            if(map.grid[i][j] === "barrier" && map.grid[i+1][j] === "barrier" && map.grid[i][j+1] === "barrier" && map.grid[i+1][j+1] === "barrier")
            {
                
                markCellAsInvalid(gameContainer, i, j);
                markCellAsInvalid(gameContainer, i+1, j);
                markCellAsInvalid(gameContainer, i, j+1);
                markCellAsInvalid(gameContainer, i+1, j+1);
                isValid = false;
            }
        }
    }

    return isValid;
    
}