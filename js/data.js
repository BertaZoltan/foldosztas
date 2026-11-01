class House{
    #personCount;

    constructor(num){
        this.#personCount = num;
    }

    get personCount() {
        return this.#personCount;
    }
};

const easyMap = {
    rows: 5,
    columns: 5,

    map: [
        [new House(1), "grass", new House(5), "grass", "grass"],
        ["grass", "grass", "grass", "grass", "grass"],
        ["grass", new House(1), "grass", "grass", "grass"],
        ["grass", "grass", "grass", new House(5), "grass"],
        [new House(1), "grass", "grass", "grass", "grass"]
    ],

    generateMap(gameContainer)
    {
        gameContainer.innerHTML = "";

        for(let i = 0;i<this.rows;i++)
        {
            gameContainer.innerHTML += `<div class="row" id="sor${i}"></div>`;

            const aktualisSor = document.querySelector(`#sor${i}`);

            for(let j = 0;j<this.columns;j++)
            {
                let type, rotation;

                if (savedGrid) 
                {
                    type = savedGrid[i][j].type;
                    rotation = parseInt(savedGrid[i][j].dir);
                } 
                else 
                {
                    type = levelData.grid[i][j].type;
                    rotation = Math.floor(Math.random() * 4);
                }

                let picture = `media/${type}_base.png`;

                aktualisSor.innerHTML += `<div class="col g-col-0 justify-content-center" id="cell_${i}_${j}" data-type="${type}" data-rotation="${rotation}"><img src=${picture} style="transform: rotate(${rotation * 90}deg)"></div>`
            }
        }
    }
};