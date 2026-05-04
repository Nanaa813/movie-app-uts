const apiKey = "00461fb9fa50b1275e7bf9d892b08bf3";

const url = `https://api.themoviedb.org/3/movie/popular?api_key=${apiKey}`;

fetch(url)
  .then(response => response.json())
  .then(data => {
    console.log("Popular Movies:");
    data.results.slice(0, 5).forEach(movie => {
      console.log(movie.title);
    });
  })
  .catch(error => {
    console.log("Error:", error);
  });
