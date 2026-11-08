import {GameMap, House} from './state.js'

const STORAGE_KEY = 'foldosztas_saves';

export function getAllSaves() {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
}

export function saveGameState(playerName, difficulty, elapsedSeconds, map)
{
    const saves = getAllSaves();
    const now = new Date();
    
    const newSave = {
        id: Date.now().toString(),
        name: playerName,
        createdAt: now,
        difficulty: difficulty,
        elapsed: elapsedSeconds,
        map: {
            rows: map.rows,
            columns: map.columns,

            grid: map.grid.map(row => row.map(cell => cell instanceof House ? { type: 'house', personCount: cell.personCount } : cell))
        }

    };

    saves.unshift(newSave);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saves));
    return newSave;
}

export function restoreGameMap(mapData)
{
    const restoredGrid = mapData.grid.map(row => row.map(cell => {
        if (cell && typeof cell === 'object' && cell.type === 'house')
        {
            return new House(cell.personCount);
        }
        return cell;
    }));

    return new GameMap(mapData.rows, mapData.columns, restoredGrid);
}

export function deleteSave(id)
{
    const saves = getAllSaves().filter(save => save.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saves));
}