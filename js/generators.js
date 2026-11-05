function generateGrid(grid)
{
    return grid.map((row, r) => `<div class="row g-0">
        ${row.map((cell, c) => `<div class="col g-col-0 justify-content-center" data-row="${r}" data-col="${c}">${cell instanceof House ? `<img src="/media/house_${cell.personCount}.png"></img>` : `<img src="/media/grass.png"></img>`}</div>`).join("")}
        </div>`).join("");
}