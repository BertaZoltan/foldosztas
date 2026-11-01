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
    ]
};

const mediumMap = {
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

const hardMap = {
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