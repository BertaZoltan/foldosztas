import {GameMap, House} from './state.js'

const GAME_STORAGE_KEY = 'foldosztas_saves';
const LEADERBOARD_STORAGE_KEY = 'foldosztas_leaderboard';

export function getAllVictory()
{
    const raw = localStorage.getItem(LEADERBOARD_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
}

export function saveVictory(playerName, difficulty, elapsedSeconds)
{
    const saves = getAllVictory();
    const now = new Date();
    
    const newSave = {
        id: Date.now().toString(),
        name: playerName,
        createdAt: now,
        difficulty: difficulty,
        elapsed: elapsedSeconds
    };

    saves.unshift(newSave);
    localStorage.setItem(LEADERBOARD_STORAGE_KEY, JSON.stringify(saves));
    return newSave;
}

export function getAllGameSaves() {
    const raw = localStorage.getItem(GAME_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
}

export function saveGameState(playerName, difficulty, elapsedSeconds, map)
{
    const saves = getAllGameSaves();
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
    localStorage.setItem(GAME_STORAGE_KEY, JSON.stringify(saves));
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

export function deleteGameSave(id)
{
    const saves = getAllGameSaves().filter(save => save.id !== id);
    localStorage.setItem(GAME_STORAGE_KEY, JSON.stringify(saves));
}