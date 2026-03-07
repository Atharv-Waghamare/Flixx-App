const global = {
  current: window.location.pathname,
  search: {
    term: "",
    type: "",
    page: 1,
    totalPages: 1,
    totalResults: 0,
  },
  api: {
    apiUrl: "https://api.themoviedb.org/3/",
    apiKey: "e757296fe54c35e48a6886af67309f71",
  },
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

async function displayMovieDetails() {
  const movieId = window.location.search.split("=")[1];

  const movie = await fetchAPIdata(`movie/${movieId}`);

  console.log(movie);

  displayBackdropImage("movie", movie.backdrop_path);

  const div = document.createElement("div");

  div.innerHTML = `
    <div class="details-top">
    <div>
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
            alt="${movie.title}" />
            `
    }
    </div>
    <div>
      <h2>${movie.title}</h2>
      <p>
        <i class="fas fa-star text-primary"></i>
        ${movie.vote_average.toFixed(1)} / 10
      </p>
      <p class="text-muted">Release Date: ${movie.release_date}</p>
      <p>
        ${movie.overview}
      </p>
      <h5>Genres</h5>
      <ul class="list-group">
        ${movie.genres.map((genre) => `<li>${genre.name}</li>`).join("")}
      </ul>
      <a href="${movie.homepage}" class="btn">Visit Movie Homepage</a>
    </div>
  </div>
  <div class="details-bottom">
    <h2>Movie Info</h2>
    <ul>
      <li><span class="text-secondary">Budget:</span> ${
        movie.budget ? `$${movie.budget}` : `N/A`
      }</li>
      <li><span class="text-secondary">Revenue:</span> ${
        movie.revenue ? `$${movie.revenue}` : `N/A`
      }</li>
      <li><span class="text-secondary">Runtime:</span> ${movie.runtime} minutes</li>
      <li><span class="text-secondary">Status:</span> ${movie.status}</li>
    </ul>
    <h4>Production Companies</h4>
    <div class="list-group">${movie.production_companies.map((company) => `<span>${company.name}</span>`).join(" , ")}</div>
  </div>
  `;

  document.getElementById("movie-details").appendChild(div);
}

async function displayShowDetails() {
  const ShowId = window.location.search.split("=")[1];

  const show = await fetchAPIdata(`tv/${ShowId}`);

  console.log(show);

  displayBackdropImage("show", show.backdrop_path);

  const div = document.createElement("div");

  div.innerHTML = `
    <div class="details-top">
    <div>
    ${
      show.poster_path
        ? `
        <img
            src="https://image.tmdb.org/t/p/w500/${show.poster_path}"
            class="card-img-top"
            alt="${show.name}"
            />
            `
        : `<img
            src="images/no-image.jpg"
            class="card-img-top"
            alt="${show.name}" />
            `
    }
    </div>
    <div>
      <h2>${show.name}</h2>
      <p>
        <i class="fas fa-star text-primary"></i>
        ${show.vote_average.toFixed(1)} / 10
      </p>
      <p class="text-muted">Release Date: ${show.release_date}</p>
      <p>
        ${show.overview}
      </p>
      <h5>Genres</h5>
      <ul class="list-group">
        ${show.genres.map((genre) => `<li>${genre.name}</li>`).join("")}
      </ul>
      <a href="${show.homepage}" class="btn">Visit show Homepage</a>
    </div>
  </div>
  <div class="details-bottom">
    <h2>show Info</h2>
    <ul>
      <li><span class="text-secondary">Number Of Episodes:</span> ${
        show.number_of_episodes ? `${show.number_of_episodes}` : `N/A`
      }</li>
      <li><span class="text-secondary">First Episode To Air Date: </span> ${
        show.first_air_date ? `${show.first_air_date}` : `N/A`
      }</li>
      <li><span class="text-secondary">Last Episode To Air: </span> ${
        show.last_episode_to_air ? `${show.last_episode_to_air.name}` : `N/A`
      }</li>
      <li><span class="text-secondary">Next Episode To Air: </span> ${
        show.next_episode_to_air ? `${show.next_episode_to_air.name}` : `N/A`
      }</li>
      <li><span class="text-secondary">Status:</span> ${show.status}</li>
    </ul>
    <h4>Production Companies</h4>
    <div class="list-group">${show.production_companies.map((company) => `<span>${company.name}</span>`).join(" , ")}</div>
  </div>
  `;

  document.getElementById("show-details").appendChild(div);
}

function displayBackdropImage(type, backdrop_path) {
  const overlayDiv = document.createElement("div");
  overlayDiv.style.backgroundImage = `url(https://image.tmdb.org/t/p/original/${backdrop_path})`;

  overlayDiv.style.backgroundSize = "cover";
  overlayDiv.style.backgroundPosition = "center";
  overlayDiv.style.backgroundRepeat = "no-repeat";
  overlayDiv.style.height = "100vh";
  overlayDiv.style.width = "100vw";
  overlayDiv.style.position = "absolute";
  overlayDiv.style.top = "0";
  overlayDiv.style.left = "0";
  overlayDiv.style.zIndex = "-1";
  overlayDiv.style.opacity = "0.1";

  if (type === "movie") {
    document.querySelector("#movie-details").appendChild(overlayDiv);
  } else {
    document.querySelector("#show-details").appendChild(overlayDiv);
  }
}

// Search Movies/TV Shows
async function search() {
  const queryString = window.location.search;
  const urlParams = new URLSearchParams(queryString);

  global.search.type = urlParams.get("type");
  global.search.term = urlParams.get("search-term");

  if (global.search.term !== "" && global.search.term !== null) {
    const { results, total_pages, page, total_results } = await searchAPIdata();

    global.search.page = page;
    global.search.totalPages = total_pages;
    global.search.totalResults = total_results;

    if (results.length > 0) {
      displaySearchResults(results);
      displayPagination(total_pages, page);
    } else {
      showAlert("No Results. Please try again");
    }
  } else {
    showAlert("Please enter a search term");
  }
}

function displaySearchResults(results) {
  console.log(results);
  // Clear Prev Data
  document.querySelector("#search-results").innerHTML = "";
  document.querySelector("#search-results-heading").innerHTML = "";
  document.querySelector("#pagination").innerHTML = "";

  results.forEach((result) => {
    const div = document.createElement("div");
    div.classList.add("card");
    div.innerHTML = `
    <a href="${global.search.type}-details.html?id=${result.id}">
    ${
      result.poster_path
        ? `
        <img
            src="https://image.tmdb.org/t/p/w500/${result.poster_path}"
            class="card-img-top"
            alt="${global.search.type === "movie" ? result.title : result.name}"
            />
            `
        : `<img
            src="images/no-image.jpg"
            class="card-img-top"
            alt="${global.search.type === "movie" ? result.title : result.name}" />
            `
    } 
          </a>
    <div class="card-body">
      <h5 class="card-title">${global.search.type === "movie" ? result.title : result.name}</h5>
      <p class="card-text">
        <small class="text-muted">Release: ${global.search.type === "movie" ? result.release_date : result.first_air_date}</small>
      </p>
    </div>
    `;

    document.querySelector("#search-results-heading").innerHTML = `
       <h2>${results.length} of ${global.search.totalResults} Results for ${global.search.term}</h2>
    `;

    document.querySelector("#search-results").appendChild(div);
  });

  displayPagination();
}

// Create Pagination
function displayPagination() {
  const paginationDiv = document.querySelector("#pagination");
  if (paginationDiv.querySelector(".pagination")) {
    paginationDiv.removeChild(paginationDiv.querySelector(".pagination"));
  }

  const div = document.createElement("div");
  div.classList.add("pagination");

  div.innerHTML = `
    <button class="btn btn-primary" id="prev">Prev</button>
    <button class="btn btn-primary" id="next">Next</button>
    <div class="page-counter">Page ${global.search.page} of ${global.search.totalPages}</div>
  `;

  paginationDiv.appendChild(div);

  if (global.search.page === 1) {
    document.querySelector("#prev").disabled = true;
  }
  if (global.search.page === global.search.totalPages) {
    document.querySelector("#next").disabled = true;
  }

  // Add Next Functionality
  document.querySelector("#next").addEventListener("click", async () => {
    global.search.page++;
    const { results, totalPages } = await searchAPIdata();
    displaySearchResults(results);
  });

  // Add Prev Functionality
  document.querySelector("#prev").addEventListener("click", async () => {
    global.search.page--;
    const { results, totalPages } = await searchAPIdata();
    displaySearchResults(results);
  });
}

async function displaySliderMovies() {
  const { results } = await fetchAPIdata("movie/now_playing");

  results.forEach((movie) => {
    const div = document.createElement("div");
    div.classList.add("swiper-slide");

    div.innerHTML = `
      <a href="movie-details.html?id=${movie.id}">
        <img src="https://image.tmdb.org/t/p/w500${movie.poster_path}" alt="${movie.title}" />
      </a>
      <h4 class="swiper-rating">
        <i class="fas fa-star text-secondary"></i> ${movie.vote_average.toFixed(1)} / 10
      </h4>
    `;
    document.querySelector(".swiper-wrapper").appendChild(div);
  });

  initSwiper();
}

function initSwiper() {
  const swiper = new Swiper(".swiper", {
    slidesPerView: 1,
    spaceBetween: 30,
    freeMode: true,
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    loop: true,
    autoplay: {
      delay: 4000,
      disableOnInteraction: false,
    },
    breakpoints: {
      500: {
        slidesPerView: 2,
      },
      700: {
        slidesPerView: 3,
      },
      1200: {
        slidesPerView: 4,
      },
    },
  });
}

async function fetchAPIdata(endpoint) {
  const API_KEY = global.api.apiKey;
  const API_URL = global.api.apiUrl;

  showSpinner();
  const response = await fetch(
    `${API_URL}${endpoint}?api_key=${API_KEY}&language=en-US`,
  );

  const data = await response.json();

  removeSpinner();

  return data;
}

async function searchAPIdata() {
  const API_KEY = global.api.apiKey;
  const API_URL = global.api.apiUrl;

  showSpinner();
  const response = await fetch(
    `${API_URL}search/${global.search.type}?api_key=${API_KEY}&language=en-US&query=${global.search.term}&page=${global.search.page}`,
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

function showAlert(className = "error", message) {
  const alertEl = document.createElement("div");
  alertEl.classList.add("alert", className);
  alertEl.appendChild(document.createTextNode(message));
  document.querySelector("#alert").appendChild(alertEl);
  setTimeout(() => alertEl.remove(), 3000);
}

// Init Router
function init() {
  switch (global.current) {
    case "/":
    case "/index.html":
      displayPopularMovies();
      displaySliderMovies();
      break;
    case "/movie-details.html":
      displayMovieDetails();
      break;
    case "/search.html":
      search();
      break;
    case "/shows.html":
      displayPopularShows();
      break;
    case "/tv-details.html":
      displayShowDetails();
      break;

    default:
      break;
  }

  highlightActiveLink();
}

// Event Listers

document.addEventListener("DOMContentLoaded", init);
