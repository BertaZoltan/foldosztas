import {House} from './state.js';
import {Queue} from './utils.js';
import { markCellAsInvalid, clearErrors } from './generators.js';

export function checkValidity(map, gameContainer)
{
    clearErrors(gameContainer);

    let blockWallsCorrect = checkBlockWallsValidity(map, gameContainer);

    let totalHouseNeeds = 0;
    let totalWalls = 0;

    map.grid.forEach(row => row.forEach(cell => {
        if (cell instanceof House) {
            totalHouseNeeds += cell.personCount;
        } else if (cell === "barrier") {
            totalWalls++;
        }
    }));

    const isBoardFullyCovered = (totalHouseNeeds + totalWalls) === (map.rows * map.columns);

    if(areWallsConnected(map))
    {
        if(checkLandsValidity(map, gameContainer) && blockWallsCorrect && isBoardFullyCovered)
        {
            return true;
        }
    }
    else
    {
        markAllWallsAsInvalid(map, gameContainer);
    }

    return false;
}

function markAllWallsAsInvalid(map, gameContainer)
{
    map.grid.forEach((row, r) => row.forEach((cell, c) => {

        if(cell === "barrier")
        {
            markCellAsInvalid(gameContainer, r, c);
        }

    }));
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

    if (countBarrierCells === 0) {
        return false;
    }

    const connectedCount = startBFS(map, firstWall[0], firstWall[1], (cell) => cell === "barrier");

    return countBarrierCells === connectedCount.count /*&& countBarrierCells != 1*/;
}

function startBFS(map, x, y, condition)
{
    let count = 1;

    let houses = [];

    if (map.grid[x][y] instanceof House) {
        houses.push([x, y]);
    }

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

                if (map.grid[cell[0]][cell[1]] instanceof House) {
                    houses.push([cell[0], cell[1]]);
                }
            }

        });
    }


    return {count, houseCount: houses.length};
}

function checkLandsValidity(map, gameContainer)
{
    let isValid = true;
    map.grid.forEach((row, r) => row.forEach((cell, c) => {

        if(cell instanceof House)
        {
            const count = startBFS(map, r, c, (cell) => cell !== "barrier");

            if(count.count < cell.personCount)
            {
                markCellAsInvalid(gameContainer, r, c);
                isValid = false;
            }

            if(count.count > cell.personCount)
            {
                markCellAsInvalid(gameContainer, r, c);
                isValid = false;
            }

            if(count.houseCount > 1)
            {
                markCellAsInvalid(gameContainer, r, c);
                isValid = false;
            }
        }

    }));

    return isValid;
}

function includesElement(array, coord)
{
    for (const c of array)
    {
        if (c[0] === coord[0] && c[1] === coord[1])
        {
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