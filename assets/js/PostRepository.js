import { Post } from "./Post.js";

export class PostRepository {
    #posts;

    constructor() {
        this.#posts = [];
    }

    add(post) {
        if (!(post instanceof Post)) {
            throw new Error("Invalid post.");
        }

        for (const savedPost of this.#posts) {
            if (savedPost.url === post.url) {
                throw new Error("Duplicate post.");
            }
        }

        this.#posts.push(post);
    }

    getAll() {
        return [...this.#posts];
    }

    get size() {
        return this.#posts.length;
    }

    search(keyword) {
        return this.#posts.filter(
            post => post.matchesKeyword(keyword)
        );
    }
    filter(state) {
        const result = [];

        for (const post of this.#posts) {
            if (
                post.matchesKeyword(state.keyword) &&
                post.matchesCategory(state.category) &&
                post.matchesSeries(state.series)
            ) {
                result.push(post);
            }
        }

        if (state.sort === "newest") {
            result.sort((a, b) => b.date.localeCompare(a.date));
        } else {
            result.sort((a, b) => a.date.localeCompare(b.date));
        }

        return result;
    }
}