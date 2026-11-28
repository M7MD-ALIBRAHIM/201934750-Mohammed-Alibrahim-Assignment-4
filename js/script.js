
"use strict";

// =====================================
// 1. Dynamic Greeting
// =====================================

const greeting = document.getElementById("greeting");
const currentHour = new Date().getHours();

if (currentHour < 12) {
    greeting.textContent = "Good Morning!";
} else if (currentHour < 18) {
    greeting.textContent = "Good Afternoon!";
} else {
    greeting.textContent = "Good Evening!";
}


// =====================================
// 2. Dark Mode and Theme Preference
// =====================================

const themeToggle = document.getElementById("theme-toggle");

try {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
    }
} catch (error) {
    console.warn("Unable to load theme preference.");
}

function updateThemeButton() {
    const isDark = document.body.classList.contains("dark-mode");

    themeToggle.textContent = isDark ? "Light Mode" : "Dark Mode";
}

updateThemeButton();

themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    const isDark = document.body.classList.contains("dark-mode");

    try {
        localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch (error) {
        console.warn("Unable to save theme preference.");
    }

    updateThemeButton();
});


// =====================================
// 3. Mobile Navigation Menu
// =====================================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

function closeMenu() {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
}

menuToggle.addEventListener("click", function () {

    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "✕" : "☰";
});

navLinks.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        closeMenu();
    }
});


// =====================================
// 4. Project Search, Filtering and Sorting
// =====================================

const filterButtons = document.querySelectorAll(".filter-btn");
const projectsGrid = document.getElementById("projects-grid");

const projectCards = Array.from(
    projectsGrid.querySelectorAll(".project-card")
);

const projectSearch = document.getElementById("project-search");
const sortProjects = document.getElementById("sort-projects");
const projectCount = document.getElementById("project-count");
const noProjects = document.getElementById("no-projects");

// Application state
const projectState = {
    category: "all",
    sort: "default",
    search: ""
};

function updateProjects() {

    const sortedCards = [...projectCards];

    // Sort projects alphabetically
    if (projectState.sort !== "default") {

        sortedCards.sort(function (a, b) {

            const nameA = a.querySelector("h3").textContent.trim();
            const nameB = b.querySelector("h3").textContent.trim();

            if (projectState.sort === "az") {
                return nameA.localeCompare(nameB);
            }

            return nameB.localeCompare(nameA);
        });
    }

    let visibleProjects = 0;

    sortedCards.forEach(function (card) {

        const category = card.dataset.category;
        const title = card.querySelector("h3").textContent;
        const description = card.querySelector("p").textContent;

        const searchableText =
            (title + " " + description).toLowerCase();

        // Check selected category
        const matchesCategory =
            projectState.category === "all" ||
            projectState.category === category;

        // Check search input
        const matchesSearch =
            searchableText.includes(projectState.search);

        const isVisible = matchesCategory && matchesSearch;

        card.classList.toggle("hidden", !isVisible);

        if (isVisible) {
            visibleProjects++;
        }

        projectsGrid.appendChild(card);
    });

    // Update project count
    projectCount.textContent =
        `Showing ${visibleProjects} of ${projectCards.length} projects`;

    // Display empty state
    noProjects.classList.toggle("hidden", visibleProjects > 0);
}

// Category filtering
filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        projectState.category = button.dataset.filter;

        filterButtons.forEach(function (btn) {

            const isActive = btn === button;

            btn.classList.toggle("active", isActive);
            btn.setAttribute("aria-pressed", String(isActive));
        });

        updateProjects();
    });
});

// Live search
projectSearch.addEventListener("input", function () {

    projectState.search =
        projectSearch.value.trim().toLowerCase();

    updateProjects();
});

// Sorting
sortProjects.addEventListener("change", function () {

    projectState.sort = sortProjects.value;

    updateProjects();
});

updateProjects();


// =====================================
// 5. GitHub API and Statistics Dashboard
// =====================================

const githubUsername = "M7MD-ALIBRAHIM";

const githubRepos = document.getElementById("github-repos");
const githubLoading = document.getElementById("github-loading");
const githubError = document.getElementById("github-error");

const repoCount = document.getElementById("repo-count");
const starCount = document.getElementById("star-count");
const languageCount = document.getElementById("language-count");

const refreshRepos = document.getElementById("refresh-repos");

// Calculate GitHub statistics
function updateGitHubStats(repositories) {

    const totalStars = repositories.reduce(function (total, repo) {
        return total + repo.stargazers_count;
    }, 0);

    const languages = new Set(
        repositories
            .map(function (repo) {
                return repo.language;
            })
            .filter(Boolean)
    );

    repoCount.textContent = repositories.length;
    starCount.textContent = totalStars;
    languageCount.textContent = languages.size;
}

// Create a repository card
function createRepositoryCard(repo) {

    const card = document.createElement("article");
    card.className = "github-card";

    const title = document.createElement("h3");
    title.textContent = repo.name;

    const description = document.createElement("p");
    description.textContent =
        repo.description || "No description available.";

    const language = document.createElement("span");
    language.className = "github-language";
    language.textContent =
        repo.language || "Language not specified";

    const stars = document.createElement("p");
    stars.textContent = `★ ${repo.stargazers_count} stars`;

    const link = document.createElement("a");
    link.href = repo.html_url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "View Repository →";

    card.append(
        title,
        description,
        language,
        stars,
        link
    );

    return card;
}

// Fetch GitHub repositories
async function loadGitHubRepositories() {

    githubLoading.classList.remove("hidden");
    githubError.classList.add("hidden");

    refreshRepos.disabled = true;
    refreshRepos.textContent = "Loading...";

    githubRepos.replaceChildren();

    repoCount.textContent = "--";
    starCount.textContent = "--";
    languageCount.textContent = "--";

    const controller = new AbortController();

    const timeout = setTimeout(function () {
        controller.abort();
    }, 10000);

    try {

        const response = await fetch(
            `https://api.github.com/users/${githubUsername}/repos?per_page=100&sort=updated`,
            { signal: controller.signal }
        );

        if (!response.ok) {

            if (response.status === 403 ||
                response.status === 429) {

                throw new Error(
                    "GitHub request limit reached. Please try again later."
                );
            }

            throw new Error(
                "Unable to retrieve GitHub repositories."
            );
        }

        const repositories = await response.json();

        if (!Array.isArray(repositories)) {
            throw new Error("Unexpected API response.");
        }

        // Update dashboard
        updateGitHubStats(repositories);

        // Select recently updated non-fork repositories
        const latestRepos = repositories
            .filter(function (repo) {
                return !repo.fork;
            })
            .sort(function (a, b) {
                return new Date(b.updated_at) -
                       new Date(a.updated_at);
            })
            .slice(0, 6);

        if (latestRepos.length === 0) {

            githubError.textContent =
                "No public original repositories found.";

            githubError.classList.remove("hidden");
            return;
        }

        // Render cards efficiently
        const fragment = document.createDocumentFragment();

        latestRepos.forEach(function (repo) {
            fragment.appendChild(createRepositoryCard(repo));
        });

        githubRepos.appendChild(fragment);

    } catch (error) {

        console.error("GitHub API error:", error);

        if (error.name === "AbortError") {

            githubError.textContent =
                "The request took too long. Please try again.";

        } else if (
            error.message.includes("request limit")
        ) {

            githubError.textContent = error.message;

        } else {

            githubError.textContent =
                "Unable to load GitHub repositories. " +
                "Check your internet connection and try again.";
        }

        githubError.classList.remove("hidden");

    } finally {

        clearTimeout(timeout);

        githubLoading.classList.add("hidden");

        refreshRepos.disabled = false;
        refreshRepos.textContent = "Refresh Repositories";
    }
}

// Refresh button
refreshRepos.addEventListener("click", loadGitHubRepositories);

// Load repositories when the page opens
loadGitHubRepositories();


// =====================================
// 6. Contact Form and Character Counter
// =====================================

const contactForm = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

const characterCount = document.getElementById("character-count");

// Update character counter
function updateCharacterCount() {

    characterCount.textContent =
        `${messageInput.value.length} / 500 characters`;
}

messageInput.addEventListener("input", updateCharacterCount);

updateCharacterCount();

// Display form feedback
function showFormFeedback(message, type) {

    formMessage.textContent = message;

    formMessage.classList.remove("success", "error");
    formMessage.classList.add(type);
}

// Validate contact form
contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    if (!name || !email || !message) {

        showFormFeedback(
            "Please complete all fields.",
            "error"
        );

        return;
    }

    if (name.length < 2) {

        showFormFeedback(
            "Please enter a valid name.",
            "error"
        );

        nameInput.focus();
        return;
    }

    if (!emailInput.checkValidity()) {

        showFormFeedback(
            "Please enter a valid email address.",
            "error"
        );

        emailInput.focus();
        return;
    }

    if (message.length < 10) {

        showFormFeedback(
            "Your message must contain at least 10 characters.",
            "error"
        );

        messageInput.focus();
        return;
    }

    if (message.length > 500) {

        showFormFeedback(
            "Your message cannot exceed 500 characters.",
            "error"
        );

        messageInput.focus();
        return;
    }

    showFormFeedback(
        `Thank you, ${name}! Your form was completed successfully. ` +
        "This demonstration does not send emails.",
        "success"
    );

    contactForm.reset();
    updateCharacterCount();
});


// =====================================
// 7. Back to Top Button
// =====================================

const backToTop = document.getElementById("back-to-top");

function updateBackToTop() {

    backToTop.classList.toggle(
        "hidden",
        window.scrollY < 400
    );
}

window.addEventListener(
    "scroll",
    updateBackToTop,
    { passive: true }
);

updateBackToTop();

backToTop.addEventListener("click", function () {

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
        top: 0,
        behavior: reducedMotion ? "auto" : "smooth"
    });
});
