let leftBtns = document.querySelectorAll(".leftBtn");
let rightBtns = document.querySelectorAll(".rightBtn");
const input = document.querySelector("#search-input");
const template2 = document.querySelector("#msearchdisplay");
const searchdisp = document.querySelector("#searchdisplay");
const resultdisp = document.querySelector("#displayres");
//! Scrolling the page
leftBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    let section = btn.closest(".movieSection");
    let container = section.querySelector(".moviecontainer");
    container.scrollBy({
      left: -300,
      behavior: "smooth"
    });
  });
});
rightBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    let section = btn.closest(".movieSection");
    let container = section.querySelector(".moviecontainer");
    container.scrollBy({
      left: 300,
      behavior: "smooth"
    });
  });
});
//! API call
const template = document.getElementById("movie-template");
function apicaller(genresid, containerno) {
  const url = `https://api.themoviedb.org/3/discover/movie?api_key=603bc4a6fe290778530b654d5000ecb9&with_genres=${genresid}`;
  let id = "conatinermovie" + containerno;
  // console.log(id);
  let popularmov = document.getElementById(id);
  let mov = async () => {
    let response = await fetch(url);
    let wholedata = await response.json();
    let data = wholedata.results;
    // console.log(data);
    // console.log(id, popularmov);
    data.forEach((curmov) => {
      const card = template.content.cloneNode(true);
      // console.log(card);

      card.querySelector(".poster").src = "https://image.tmdb.org/t/p/w500" + curmov.poster_path;

      card.querySelector(".movieName").textContent = curmov.title;
      card.querySelector(".releaseYear").textContent = curmov.release_date.slice(0, 4);
      card.querySelector(".rating").textContent = "⭐ " + curmov.vote_average.toFixed(1);
      popularmov.append(card);
    });
  }
  (mov)();
}
let arr = [28, 35, 10749, 27]; //genre id
for (let i = 1; i <= arr.length; i++) {
  apicaller(arr[i - 1], i);
}
//!Search API Call
function apicaller2(query) {
  let url = `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(query)}&api_key=603bc4a6fe290778530b654d5000ecb9`;
  let apicallerforsearch = async () => {
    try {
      let response = await fetch(url);
      let datas = await response.json();
      console.log(datas);
      let useful = datas.results;
      resultdisp.innerHTML = "";
      useful.forEach((curr) => {
        const card = template2.content.cloneNode(true);
        if (curr.poster_path) {
          card.querySelector(".saerchposter").src = "https://image.tmdb.org/t/p/w500" + curr.poster_path;
        } else {
          card.querySelector(".saerchposter").src = "https://placehold.co/500x750?text=Poster+Not+Available";
        }
        card.querySelector(".SmovieName").textContent = curr.original_title;
        card.querySelector(".SreleaseYear").textContent = curr.release_date?.slice(0, 4) || "N/A";
        card.querySelector(".srating").textContent = "⭐ " + curr.vote_average.toFixed(1)
        card.querySelector(".smin").textContent = curr.overview;
        resultdisp.append(card);
      });
    }
    catch (err) {
      searchdisp.textContent = err;
    }

  }
  apicallerforsearch();
}

input.addEventListener("focus", () => {
  searchdisp.style.display = "block";
});
let timer;
function debounce(apicaller2, query, delay) {
  clearTimeout(timer);

  timer = setTimeout(() => {
    apicaller2(query);
  }, delay);
}
input.addEventListener("input", (event) => {
  const query = event.target.value.trim();
  if (query.length > 2) {
    debounce(apicaller2, query, 500);
  }
  else {
    clearTimeout(timer);
    resultdisp.innerHTML = "";
  }
});
input.addEventListener("blur", () => {
  searchdisp.style.display = "none";
});

