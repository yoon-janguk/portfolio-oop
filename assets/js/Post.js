export class Post {
    #title;
    #date;
    #categories;
    #series;
    #url;

    constructor(title, date, categories, series, url) {
        if (typeof title !== "string" || title.trim() === "") {
            throw new Error("Title is required.");
        }

        if (typeof date !== "string" ||
            !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
            isNaN(Date.parse(date)) ||
            new Date(date).toISOString().slice(0, 10) !== date) {
            throw new Error("Invalid date.");
        }

        if (!Array.isArray(categories) || categories.length === 0) {
            throw new Error("Categories are required.");
        }

        for (const category of categories) {
            if (typeof category !== "string" || category.trim() === "") {
                throw new Error("Invalid category.");
            }
        }

        if (series !== null &&
            (typeof series !== "string" || series.trim() === "")) {
            throw new Error("Invalid series.");
        }

        if (typeof url !== "string" || url.trim() === "") {
            throw new Error("URL is required.");
        }

        this.#title = title.trim();
        this.#date = date;
        this.#categories = [...categories];
        this.#series = series;
        this.#url = url.trim();
    }

    get title() {
        return this.#title;
    }

    get date() {
        return this.#date;
    }

    get categories() {
        return [...this.#categories];
    }

    get series() {
        return this.#series;
    }

    get url() {
        return this.#url;
    }

    matchesKeyword(keyword) {
        return this.#title.toLowerCase().includes(
            keyword.trim().toLowerCase()
        );
    }

    matchesCategory(category) {
        return category === "All" ||
            this.#categories.includes(category);
    }

    matchesSeries(series) {
        return series === "All" ||
            this.#series === series;
    }
}