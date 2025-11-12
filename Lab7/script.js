// Cache the DOM elements
var button = document.getElementById("button");
var nume = document.getElementById("nume");
var prenume = document.getElementById("prenume");
var img = document.querySelector("img");
var asteptari = document.getElementById("asteptari");
var body = document.querySelector("body");

// Add event listener on click
button.addEventListener("click", altaViata);

// Define function
function altaViata() {
  nume.innerHTML = "Software Engineer";
  prenume.innerHTML = "Microsoft";

  asteptari.innerHTML = `
    <ul>
      <li>Libertate financiară</li>
      <li>Educație superioară</li>
    </ul>
  `;

  img.src = "https://upload.wikimedia.org/wikipedia/commons/7/73/Lion_waiting_in_Namibia.jpg";
  // Asigură-te că imaginea există în folderul "images"
  img.style.opacity = "0.7";   
  img.style.width = "300px";
  img.style.height = "200px";   
  body.style.backgroundColor = "#222";
  body.style.transition = "background-color 1s ease";
}
