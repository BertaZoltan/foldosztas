export class GameMap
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

    get grid() {
        return this.#grid;
    }

    get rows() {
        return this.#rows;
    }

    get columns() {
        return this.#columns;
    }

    setCell(r, c, value) {
        this.#grid[r][c] = value;
    }

    toJSON() {
        return {
            rows: this.#rows,
            columns: this.#columns,
            grid: this.#grid
        };
    }
}

export class House{
    #personCount;

    constructor(num){
        this.#personCount = num;
    }

    get personCount() {
        return this.#personCount;
    }

    toJSON() {
        return { type: "house", personCount: this.#personCount };
    }
};

export const easyMap = {
    rows: 5,
    columns: 5,

    map: [
        [new House(1), "grass", new House(5), "grass", "grass"],
        ["grass", "grass", "grass", "grass", "grass"],
        ["grass", new House(1), "grass", "grass", "grass"],
        ["grass", "grass", "grass", new House(5), "grass"],
        [new House(1), "grass", "grass", "grass", "grass"]
    ]
};

export const mediumMap = {
    rows: 7,
    columns: 7,

    map: [
        [new House(12), "grass", "grass", "grass", "grass", "grass", new House(4)],
        ["grass", "grass", "grass", "grass", "grass", "grass", "grass"],
        ["grass", "grass", "grass", "grass", "grass", "grass", "grass"],
        [new House(1), "grass", new House(1), "grass", "grass", "grass", "grass"],
        ["grass", "grass", "grass", "grass", "grass", "grass", "grass"],
        [new House(7), "grass", "grass", "grass", "grass", new House(3), "grass"],
        ["grass", "grass", "grass", "grass", "grass", "grass", "grass"]
    ]
};

export const hardMap = {
    rows: 10,
    columns: 10,

    map: [
        [new House(12), "grass", "grass", "grass", "grass", "grass", "grass", new House(7), "grass", "grass"],
        ["grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass"],
        ["grass", "grass", "grass", "grass", new House(2), "grass", "grass", "grass", "grass", "grass"],
        ["grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass"],
        [new House(5), "grass", "grass", "grass", new House(1), "grass", new House(2), "grass", "grass", new House(1)],
        ["grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass"],
        ["grass", "grass", "grass", "grass", new House(1), "grass", new House(1), "grass", new House(1), "grass"],
        [new House(13), "grass", "grass", "grass", "grass", new House(1), "grass", "grass", "grass", "grass"],
        ["grass", "grass", "grass", "grass", "grass", "grass", "grass", new House(4), "grass", "grass"],
        ["grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass"]
    ]
};