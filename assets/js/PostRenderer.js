export class PostRenderer {
    #container;

    constructor(container) {
        if (!(container instanceof HTMLElement)) {
            throw new Error("Invalid container.");
        }

        this.#container = container;
    }

    createCard(post) {
        const card = document.createElement("a");
        card.className = "blog-post-card";
        card.href = post.url;

        const content = document.createElement("div");

        const meta = document.createElement("p");
        meta.className = "blog-meta";
        meta.textContent =
            post.categories.join(", ") + " · " + post.date;

        const title = document.createElement("h2");
        title.textContent = post.title;

        const arrow = document.createElement("span");
        arrow.textContent = "→";

        content.appendChild(meta);
        content.appendChild(title);

        card.appendChild(content);
        card.appendChild(arrow);

        return card;
    }

    render(posts) {
        this.#container.innerHTML = "";

        if (posts.length === 0) {
            const message = document.createElement("p");
            message.textContent = "No posts found.";
            this.#container.appendChild(message);
            return;
        }

        for (const post of posts) {
            this.#container.appendChild(this.createCard(post));
        }
    }
}