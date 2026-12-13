
const posts = {
    music: {
        title: "on repeat",
        content: "a collection of my favorite songs, albums, and artists."
    },

    favorites: {
        title: "things i love",
        content: "little things i've been obsessed with lately."
    },

    journal: {
        title: "life lately",
        content: "random thoughts, memories, and everything in between."
    },

    archive: {
        title: "the archive",
        content: "001 — on repeat\n002 — things i love\n003 — life lately"
    }
};

function openPost(category) {
    const post = posts[category];

    document.getElementById("post-title").textContent =
        post.title;

    document.getElementById("post-content").textContent =
        post.content;

    document.getElementById("post-dialog").showModal();
}

function closePost() {
    document.getElementById("post-dialog").close();
}

document.getElementById("view-all").addEventListener(
    "click",
    function() {
        openPost("archive");
    }
);
