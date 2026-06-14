const searchForm=document.querySelector('.form');
const moviecontainer=document.querySelector('.movie-container');
const inputBox=document.querySelector('.inputBox');
const myAPIkey = "ff2de9a2";
let homeMovies = [];


//spinner cycle
const showLoader = () => {
    moviecontainer.innerHTML = `
        <div class="skeleton-grid">

            <div class="skeleton-card">
                <div class="skeleton-img"></div>
                <div class="skeleton-text"></div>
                <div class="skeleton-text small"></div>
            </div>

            <div class="skeleton-card">
                <div class="skeleton-img"></div>
                <div class="skeleton-text"></div>
                <div class="skeleton-text small"></div>
            </div>

            <div class="skeleton-card">
                <div class="skeleton-img"></div>
                <div class="skeleton-text"></div>
                <div class="skeleton-text small"></div>
            </div>

        </div>
    `;
};


const getMovieInfo = async (movie) => {
    // moviecontainer.innerHTML = "";
    showLoader(); // 👈 spinner show
    const url = `https://www.omdbapi.com/?s=${movie}&apikey=${myAPIkey}`;

    const response = await fetch(url);
    const data = await response.json();

    if (data.Response === "False") {
        moviecontainer.innerHTML = `<h2>No Movies Found 😢</h2>`;
        return;
    }
     homeMovies = data.Search; 
    showMovies(homeMovies);
}
//Show movie cards (netflex Style)
const showMovies=(movies) =>{
    moviecontainer.innerHTML = "";
   
    const grid=document.createElement("div");
    grid.classList.add("movie-grid");

    movies.forEach(movie =>{
        const card=document.createElement("div");
        card.classList.add("movie-card");

        card.innerHTML=`
              <img src="${movie.Poster !== "N/A" ? movie.Poster:''}"/>
              <h3>${movie.Title}</h3>
              <p>${movie.Year}</p>
              <button  class="trailer-btn" onclick="openMovie('${movie.imdbID}')">Watch Details</button>
         
         `;
         grid.appendChild(card);
    });
    moviecontainer.appendChild(grid);

}

// Movie Details Page lo Favorite Button



function addToFavorites(movie){
    let favorites=JSON.parse(localStorage.getItem("favorites"))||[];
    const exists=favorites.some(
        item=> item.imdbID === movie.imdbID
    );
    if(!exists){
        favorites.push(movie);
        localStorage.setItem("favorites",JSON.stringify(favorites));
        alert("Added to Favorites ❤️");
    }
    else{
        alert("Already in Favorites");
    }
}

function showFavorites(){

    const favorites =
        JSON.parse(localStorage.getItem("favorites")) || [];

    if(favorites.length === 0){
        moviecontainer.innerHTML =
            "<h2>No Favorite Movies Yet ❤️</h2>";
        return;
    }

    showMovies(favorites);
}














//open single movie (Detail + Trailer)

const openMovie=async (id)=>{
    const url=`https://www.omdbapi.com/?i=${id}&apikey=${myAPIkey}`;
    const res=await fetch(url);
    const data=await res.json();
    showMovieData(data);

}





//Fuction to Show Movie data
const showMovieData = (data) => {
    moviecontainer.innerHTML = "";
    moviecontainer.classList.remove("noBackground");
    

    const {
        Title,
        imdbRating,
        Genre,
        Released,
        Runtime,
        Actors,
        Plot,
        Poster
    } = data;

    const movieElement = document.createElement('div');
     movieElement.classList.add('movie-info');
    movieElement.innerHTML = `
        
        <h2>${Title}</h2>
        <p><strong>Rating: ⭐</strong> ${imdbRating}</p>
        
    `;

    const movieGenreElement = document.createElement('div');
    movieGenreElement.classList.add('movie-genre');

    Genre.split(",").forEach(element => {
        const p = document.createElement('p');
        p.textContent = element.trim();
        movieGenreElement.appendChild(p);
    });

    movieElement.appendChild(movieGenreElement);

     movieElement.innerHTML +=`<p><strong>Released Date:</strong> ${Released}</p>
        <p><strong>Duration:</strong> ${Runtime}</p>
        <p><strong>Cast:</strong> ${Actors}</p>
        <p><strong>Plot:</strong> ${Plot}</p>`;
    
        
        // trailer adding
const trailerBtn = document.createElement("a");
trailerBtn.textContent = "🎬 Watch Trailer";
trailerBtn.classList.add("trailer-btn");

// YouTube search link
trailerBtn.href = `https://www.youtube.com/results?search_query=${Title}+trailer`;
trailerBtn.target = "_blank";

movieElement.appendChild(trailerBtn); 






const favBtn = document.createElement("button");
favBtn.textContent = "❤️ Add to Favorites";
favBtn.classList.add("fav-btn");

favBtn.onclick = () => {
    addToFavorites(data);
};

movieElement.appendChild(favBtn);






const backBtn = document.createElement("button");
backBtn.textContent = "🔙 Go Back";
backBtn.classList.add("trailer-btn","back-btn");
backBtn.onclick=()=>{
    goBack();
}
movieElement.appendChild(backBtn);   



    //  creating div for movie poster
    const moviePosterElement=document.createElement('div');
    moviePosterElement.classList.add("movie-poster");
    moviePosterElement.innerHTML=`<img src="${Poster}"/>`;
    moviecontainer.appendChild(moviePosterElement);
    moviecontainer.appendChild(movieElement);
};


const goBack = () => {
    if (homeMovies && homeMovies.length > 0) {
        showMovies(homeMovies);   // 👈 back to Netflix list
    } else {
        moviecontainer.innerHTML = `<h2>Search Movies Like Netflix 🍿</h2>`;
    }
};
// Adding event listener to search bar
searchForm.addEventListener('submit',(e)=>{
    e.preventDefault();
    const movieName=inputBox.value.trim();
    if(movieName){
       getMovieInfo(movieName);
    }
    else{
        moviecontainer.innerHTML=`<h2>Enter movie name to get movie information </h2>`;
        moviecontainer.classList.add("noBackground");
    }
});

//logout
function logout(){
    localStorage.removeItem("isLoggedIn");
    window.location.href = "index.html";
}





