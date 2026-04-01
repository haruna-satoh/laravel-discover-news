let currentTag = "all";
let currentSort = "";
let currentSearch = "";
let currentMembers = "all";

const songList = document.getElementById("song-list");

function renderSongs(songArray) {
    songList.innerHTML = "";

    const resultCount = document.getElementById("result-count");
    resultCount.textContent = `${songs.length}曲中 ${songArray.length}曲表示`;

    songArray.forEach((song) => {
        const li = document.createElement("li");

        li.className =
            "bg-white p-6 rounded-2xl shadow hover:shadow-lg transition duration-300 cursor-pointer";

        li.innerHTML = `
      <h3 class="text-xl font-bold mb-2">${song.title}</h3>
      <p class="text-gray-500 text-sm mb-2">${song.year}年 / ${song.type}</p>

      <div class="flex flex-wrap gap-1">
        ${
            song.tags
                ? song.tags
                      .map(
                          (tag) =>
                              `<span class="text-xs bg-gray-200 px-2 py-1 rounded-full">${tag}</span>`,
                      )
                      .join("")
                : ""
        }
    </div>
    `;

        // モーダル
        li.addEventListener("click", () => {
            document.getElementById("modal-title").textContent = song.title;
            document.getElementById("modal-year").textContent =
                `発売年: ${song.year}`;
            document.getElementById("modal-type").textContent =
                `種類: ${song.type}`;
            document.getElementById("modal-description").textContent =
                song.description;

            const modalTags = document.getElementById("modal-tags");
            modalTags.innerHTML = "";

            const youtubeLink = document.getElementById("youtube-link");

            if (song.tags) {
                song.tags.forEach((tag) => {
                    const span = document.createElement("span");
                    span.className =
                        "text-xs bg-gray-200 px-2 py-1 rounded-full";
                    span.textContent = tag;
                    modalTags.appendChild(span);
                });
            }

            if (song.youtube) {
                youtubeLink.href = song.youtube;
                youtubeLink.style.display = "block";
            } else {
                youtubeLink.style.display = "none";
            }

            modal.classList.remove("hidden");
            modal.classList.add("flex");
        });

        songList.appendChild(li);
    });
}
renderSongs(songs);

function updateSongs() {
    let filtered = [...songs];

    if (currentSearch !== "") {
        filtered = filtered.filter((song) =>
            song.title.toLowerCase().includes(currentSearch),
        );
    }

    if (currentTag !== "all") {
        filtered = filtered.filter(
            (song) => song.tags && song.tags.includes(currentTag),
        );
    }

    if (currentMembers !== "all") {
        filtered = filtered.filter((song) => song.members == currentMembers);
    }

    if (currentSort === "new") {
        filtered.sort((a, b) => {
            if (a.year !== b.year) return b.year - a.year;
            return b.month - a.month;
        });
    }

    if (currentSort === "old") {
        filtered.sort((a, b) => {
            if (a.year !== b.year) return a.year - b.year;
            return a.month - b.month;
        });
    }

    renderSongs(filtered);
    updateURL();
}

const closeModal = document.getElementById("close-modal");
const modal = document.getElementById("modal");

closeModal.addEventListener("click", () => {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
});

modal.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.classList.add("hidden");
        modal.classList.remove("flex");
    }
});

const searchInput = document.getElementById("search");

searchInput.addEventListener("input", () => {
    currentSearch = searchInput.value.toLowerCase();
    updateSongs();
});

const sortSelect = document.getElementById("sort");

sortSelect.addEventListener("change", () => {
    currentSort = sortSelect.value;
    updateSongs();
});

const buttons = document.querySelectorAll("#tag-filter button");

buttons.forEach((button) => {
    button.addEventListener("click", () => {
        buttons.forEach((btn) => {
            btn.classList.remove("bg-blue-500", "text-white");
        });

        button.classList.add("bg-blue-500", "text-white");

        const tag = button.dataset.tag;
        currentTag = tag;
        updateSongs();
    });
});

const memberFilter = document.getElementById("member-filter");

memberFilter.addEventListener("change", () => {
    currentMembers = memberFilter.value;
    updateSongs();
});

// URL保存
function updateURL() {
    const params = new URLSearchParams();

    if (currentTag !== "all") {
        params.set("tag", currentTag);
    }

    if (currentMembers !== "all") {
        params.set("members", currentMembers);
    }

    if (currentSort !== "") {
        params.set("sort", currentSort);
    }

    if (currentSearch !== "") {
        params.set("search", currentSearch);
    }

    const newURL = "?" + params.toString();
    history.replaceState(null, "", newURL);
}

const params = new URLSearchParams(window.location.search);

if (params.get("tag")) {
    currentTag = params.get("tag");
}

if (params.get("members")) {
    currentMembers = params.get("members");
}

if (params.get("sort")) {
    currentSort = params.get("sort");
    sortSelect.value = currentSort;
}

if (params.get("search")) {
    currentSearch = params.get("search");
    searchInput.value = currentSearch;
}

updateSongs();

console.log(songs);
