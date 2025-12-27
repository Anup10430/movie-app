const apiKey = "1780c3d8";

// Function to fetch default movies
async function fetchDefaultMovies() {
  const defaultMovieName = "action";
  const apiUrl = `https://www.omdbapi.com/?apikey=${apiKey}&s=${defaultMovieName}`;

  try {
    const response = await fetch(apiUrl);
    const data = await response.json();

    showMovie(data);
  } catch (err) {
    console.error("Error fetching default movie data:", err);
  }
}

// Function to fetch a movie based on user input
async function fetchMovie() {
  const movieName = document.getElementById("movieInput").value;
  const moviesContainer = document.getElementById("moviesList");
  moviesContainer.innerHTML = ""; //clear previous search

  if (movieName === "") {
    alert("Please enter a movie name");
    return;
  }

  const apiUrl = `https://www.omdbapi.com/?apikey=${apiKey}&s=${movieName}`;

  try {
    const response = await fetch(apiUrl);
    const data = await response.json();

    showMovie(data);
  } catch (err) {
    console.error(err);
    alert("Error fetching movie data. See console for details.");
  }
}

// Function to display movies
function showMovie(data) {
  const moviesContainer = document.getElementById("moviesList");
  
  if (data.Search === "False") { //movies are stored in Search property
    moviesContainer.innerHTML = "<p>Movie not found</p>";
    return;
  }
  data.Search.forEach((movie) => { //runs code once for each movie in the list
    if (movie.Poster == "N/A") { // skip if the poster is not found
      return;
    }
    const movieDiv = document.createElement("div");
    movieDiv.classList.add("movie-item"); //to use css

    const poster = movie.Poster;

    movieDiv.innerHTML = `
        <img src="${poster}" alt="${movie.Title} Poster">
        <h3>${movie.Title} (${movie.Year})</h3>
        <p>Year: ${movie.Year}</p>
      `;
    moviesContainer.appendChild(movieDiv); //takes data from movieDiv then insert it in moviesContainer and make appear on screen
  });
}
const button = document.getElementById("btn");
button.addEventListener("click",fetchMovie);

// Call the default function when the page loads
document.addEventListener("DOMContentLoaded", fetchDefaultMovies); //DOMContentLoaded means html is parsed, all elements exist in memory, js can access them and css can style them
