export class BlogController {
    #repository;
    #state;
    #renderer;

    constructor(repository, state, renderer) {
        this.#repository = repository;
        this.#state = state;
        this.#renderer = renderer;
    }

    refresh() {
        const posts = this.#repository.filter(this.#state);
        this.#renderer.render(posts);
    }

    search(keyword) {
        this.#state.setKeyword(keyword);
        this.refresh();
    }

    changeCategory(category) {
        this.#state.setCategory(category);
        this.refresh();
    }

    changeSeries(series) {
        this.#state.setSeries(series);
        this.refresh();
    }

    changeSort(sort) {
        this.#state.setSort(sort);
        this.refresh();
    }

    reset() {
        this.#state.reset();
        this.refresh();
    }
}