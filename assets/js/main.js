import { Post } from "./Post.js";
import { PostRepository } from "./PostRepository.js";
import { FilterState } from "./FilterState.js";
import { PostRenderer } from "./PostRenderer.js";
import { BlogController } from "./BlogController.js";
const repository = new PostRepository();
const state = new FilterState();

const renderer = new PostRenderer(
    document.getElementById("postList")
);

const controller = new BlogController(
    repository,
    state,
    renderer
);
const response = await fetch(
    new URL("../data/posts.json", import.meta.url)
);

if (!response.ok) {
    throw new Error("Failed to load posts.");
}

const data = await response.json();

for (const item of data) {
    const post = new Post(
        item.title,
        item.date,
        item.categories,
        item.series,
        item.url
    );

    repository.add(post);
}

controller.refresh();
const searchInput = document.getElementById("keyword");

searchInput.addEventListener("input", function () {
    controller.search(searchInput.value);
});
const categorySelect = document.getElementById("category");
const seriesSelect = document.getElementById("series");

categorySelect.addEventListener("change", function () {
    controller.changeCategory(categorySelect.value);

    seriesSelect.value = state.series;
    seriesSelect.disabled = state.category !== "Linux";
});

seriesSelect.addEventListener("change", function () {
    controller.changeSeries(seriesSelect.value);
});

seriesSelect.disabled = state.category !== "Linux";

const sortSelect = document.getElementById("sort");

sortSelect.addEventListener("change", function () {
    controller.changeSort(sortSelect.value);
});

const resetButton = document.getElementById("reset");

resetButton.addEventListener("click", function () {
    controller.reset();

    searchInput.value = state.keyword;
    categorySelect.value = state.category;
    seriesSelect.value = state.series;
    sortSelect.value = state.sort;

    seriesSelect.disabled = state.category !== "Linux";
});