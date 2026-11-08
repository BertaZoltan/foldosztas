export class Stopwatch
{
    #timerId = null;
    #startTime = 0;
    #elapsedTime = 0;
    #onTick = null;

    constructor(onTick)
    {
        this.#onTick = onTick;
    }

    start()
    {
        if (this.#timerId !== null)
        {
            return;
        }

        this.#startTime = Date.now() - this.#elapsedTime;

        this.#timerId = setInterval(() => {
            this.#elapsedTime = Date.now() - this.#startTime;
            if (this.#onTick) {
                this.#onTick(this.formattedTime);
            }
        }, 1000);
    }

    pause()
    {
        clearInterval(this.#timerId);
        this.#timerId = null;
    }

    reset()
    {
        this.pause();
        this.#elapsedTime = 0;

        if (this.#onTick)
        {
            this.#onTick("00:00");
        }
    }

    get elapsedSeconds()
    {
        return Math.floor(this.#elapsedTime / 1000);
    }

    setTime(seconds)
    {
        this.pause();
        this.#elapsedTime = seconds * 1000;
        if (this.#onTick) {
            this.#onTick(this.formattedTime);
        }
    }

    get formattedTime()
    {
        const total = this.elapsedSeconds;
        const minutes = String(Math.floor(total / 60)).padStart(2, '0');
        const seconds = String(total % 60).padStart(2, '0');
        return `${minutes}:${seconds}`;
    }
}