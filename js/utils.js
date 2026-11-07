export class Queue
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