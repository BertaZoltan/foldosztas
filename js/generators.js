import { House } from './state.js';

export function generateGrid(grid)
{
    return grid.map((row, r) => `<div class="row g-0">
        ${row.map((cell, c) => `<div class="col g-col-0 justify-content-center" data-row="${r}" data-col="${c}">${cell instanceof House ? `<img src="/media/house_${cell.personCount}.png"></img>` : cell === "grass" ? `<img src="/media/grass.png"></img>` : `<img src="/media/barrier.png"></img>`}</div>`).join("")}
        </div>`).join("");
}

export function clearErrors(container) {
    container.querySelectorAll(".illegalCell").forEach(cell => {
        cell.classList.remove("illegalCell");
    });
}

export function markCellAsInvalid(container, x, y) {
    const cell = container.querySelector(`.col[data-row="${x}"][data-col="${y}"]`);
    cell.classList.add("illegalCell");
}