// http://www.omdbapi.com/?i=tt3896198&apikey=2332f74e

// let url= https://omdbapi.com/?s=thor&page=1&apikey=2332f74e 


// const movie= async(search)=>{
//  const url = "https://omdbapi.com/?s="+{search}+"&page=1&apikey=2332f74e";
//   let result = await fetch(url);
//    return result.json();
// }
// moviefinder.js
// http://www.omdbapi.com/?i=tt3896198&apikey=2332f74e
// Example search URL: https://omdbapi.com/?s=thor&page=1&apikey=2332f74e

// const movie = async (search) => {
//   const url = `https://omdbapi.com/?s=${encodeURIComponent(search)}&page=1&apikey=2332f74e`;
//   const res = await fetch(url);
//   if (!res.ok) {
//     throw new Error(`Fetch failed: ${res.status} ${res.statusText}`);
//   }
//   return res.json();
// };

// async function movie(search) {
//     let url = `https://omdbapi.com/?s=${search}&page=1&apikey=2332f74e `;
//     let data = await fetch(`${url}`);
//     let data2= data.json();
//     console.log(data2)

// }

// movie("avengers");


document.getElementById("btn").addEventListener("click",searchmovies);

async function searchmovies() {
    let moviename = document.getElementById("searchBox").value;
   let container = document.getElementById("movieContainer");

   try {

         if(moviename===""){
            container.innerHTML=`<p> please enter a movie name`
            return;
         }
       
       let url = await fetch(`https://www.omdbapi.com/?t=${moviename}&apikey=2332f74e`);
       let data = await url.json();
       
       if(data.Response === "False"){
           container.innerHTML=`
           <p> error occured <p>
           `;
           return;
               }

   container.innerHTML=`
   <img src="${data.Poster}" alt = "movie poster" />
   <h2>${data.Title} (${data.Year})<h2>
   <p> <strong> released on <strong> ${data.Released} <p>
    <p> <strong> duration <strong> ${data.Runtime}
    <p> ${data.Plot} <p>
   
   `  ;

    
   } catch (error) {
    container.innerHTML= `<p> error occured  </p>`;
   }   
}

