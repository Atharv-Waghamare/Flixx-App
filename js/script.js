const global = {
  current: window.location.pathname,
};

// Functions & Apps

async function displayPopularMovies() {
  const { results } = await fetchAPIdata("movie/popular");
  results.forEach((movie) => {
    const div = document.createElement("div");
    div.classList.add("card");
    div.innerHTML = `
    <a href="movie-details.html?id=${movie.id}">
    ${
      movie.poster_path
        ? `
        <img
            src="https://image.tmdb.org/t/p/w500/${movie.poster_path}"
            class="card-img-top"
            alt="${movie.title}"
            />
            `
        : `<img
            src="images/no-image.jpg"
            class="card-img-top"
            alt="Movie Title" />
            `
    } 
          </a>
    <div class="card-body">
      <h5 class="card-title">${movie.title}</h5>
      <p class="card-text">
        <small class="text-muted">Release: ${movie.release_date}</small>
      </p>
    </div>
    `;

    document.querySelector("#popular-movies").appendChild(div);
  });
}

async function displayPopularShows() {
  const { results } = await fetchAPIdata("tv/popular");
  results.forEach((shows) => {
    const div = document.createElement("div");
    div.classList.add("card");
    div.innerHTML = `
    <a href="tv-details.html?id=${shows.id}">
    ${
      shows.poster_path
        ? `
        <img
            src="https://image.tmdb.org/t/p/w500/${shows.poster_path}"
            class="card-img-top"
            alt="${shows.title}"
            />
            `
        : `<img
            src="images/no-image.jpg"
            class="card-img-top"
            alt="shows Title" />
            `
    } 
          </a>
    <div class="card-body">
      <h5 class="card-title">${shows.name}</h5>
      <p class="card-text">
        <small class="text-muted">Release: ${shows.first_air_date}</small>
      </p>
    </div>
    `;

    document.querySelector("#popular-shows").appendChild(div);
  });
}

async function name(params) {}

async function fetchAPIdata(endpoint) {
  const API_KEY = "e757296fe54c35e48a6886af67309f71";
  const API_URL = "https://api.themoviedb.org/3/";

  showSpinner();
  const response = await fetch(
    `${API_URL}${endpoint}?api_key=${API_KEY}&language=en-US`,
  );

  const data = await response.json();

  removeSpinner();

  return data;
}

function highlightActiveLink() {
  const links = document.querySelectorAll(".nav-link");
  links.forEach((link) => {
    if (link.getAttribute("href") === global.current) {
      link.classList.add("active");
    }
  });
}

function showSpinner() {
  document.querySelector(".spinner").classList.add("show");
}
function removeSpinner() {
  document.querySelector(".spinner").classList.remove("show");
}

// Init Router
function init() {
  switch (global.current) {
    case "/":
    case "/index.html":
      displayPopularMovies();
      break;
    case "/movie-details":
      console.log("Movie Details");
      break;
    case "/search.html":
      console.log("Search");
      break;
    case "/shows.html":
      displayPopularShows();
      break;
    case "/tv-details.html":
      console.log("TV Details");
      break;

    default:
      break;
  }

  highlightActiveLink();
}

// Event Listers

document.addEventListener("DOMContentLoaded", init);
