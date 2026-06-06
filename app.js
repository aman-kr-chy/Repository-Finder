const form = document.getElementById("githubForm");
const reposDiv = document.getElementById("repos");

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const username = document.getElementById("username").value.trim();

    reposDiv.innerHTML = "<h2>Loading...</h2>";

    try {
        let page = 1;
        let allRepos = [];
        while (true) {

            const response = await fetch(
                `https://api.github.com/users/${username}/repos?per_page=100&page=${page}`
                //  `https://api.github.com/users/${username}/repos`
            );

            if (!response.ok) {
                throw new Error("User not found");
            }

            const repos = await response.json();
            if (repos.length === 0) {
                break;
            }
            allRepos.push(...repos);
            page++;
        }

        reposDiv.innerHTML = "";

        if (allRepos.length === 0) {
            reposDiv.innerHTML = "<h2>No repositories found.</h2>";
            return;
        }

        allRepos.forEach((repo) => {

            const repoCard = document.createElement("div");

            repoCard.classList.add("repo-card");

            repoCard.innerHTML = `
                <h2>
                    <a href="${repo.html_url}" target="_blank">
                        ${repo.name}
                    </a>
                </h2>

                <p>
                    ${repo.description || "No description available"}
                </p>

                <div class="repo-info">
                    <span>⭐ ${repo.stargazers_count}</span>
                    <span>🍴 ${repo.forks_count}</span>
                    <span>📝 ${repo.language || "Unknown"}</span>
                </div>
            `;
            reposDiv.appendChild(repoCard);
        });

    } catch (error) {

        reposDiv.innerHTML =
            `<h2>${error.message}</h2>`;

        console.error(error);
    }
});