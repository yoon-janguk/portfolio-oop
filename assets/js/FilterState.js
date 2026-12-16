export class FilterState {
    #keyword;
    #category;
    #series;
    #sort;

    constructor() {
        this.reset();
    }

    get keyword() {
        return this.#keyword;
    }

    get category() {
        return this.#category;
    }

    get series() {
        return this.#series;
    }

    get sort() {
        return this.#sort;
    }

    setKeyword(keyword) {
        if (typeof keyword !== "string") {
            throw new Error("Invalid keyword.");
        }

        this.#keyword = keyword.trim();
    }

    setCategory(category) {
        const categories = [
            "All", "Linux", "Security", "Security News"
        ];

        if (!categories.includes(category)) {
            throw new Error("Invalid category.");
        }

        if (this.#category !== category) {
            this.#category = category;
            this.#series = "All";
        }
    }

    setSeries(series) {
        if (series !== "All") {
            if (this.#category !== "Linux" ||
                !["bandit", "linux-basics"].includes(series)) {
                throw new Error("Invalid series.");
            }
        }

        this.#series = series;
    }

    setSort(sort) {
        if (!["newest", "oldest"].includes(sort)) {
            throw new Error("Invalid sort.");
        }

        this.#sort = sort;
    }

    reset() {
        this.#keyword = "";
        this.#category = "All";
        this.#series = "All";
        this.#sort = "newest";
    }
}