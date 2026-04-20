const moviesContainer = document.getElementById("moviesContainer");

async function getMovies() {
  try {
    const res = await fetch("https://api.tvmaze.com/shows");
    const data = await res.json();

    displayMovies(data.slice(0, 6)); 
  } catch (error) {
    console.log("Error:", error);
  }
}


function displayMovies(movies) {
  moviesContainer.innerHTML = "";

  movies.forEach(movie => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <img src="${movie.image?.medium || ''}" alt="${movie.name}">
      <h3>${movie.name}</h3>
      <p class="director">Rating: ⭐ ${movie.rating?.average || "N/A"}</p>
      <p>Language: ${movie.language}</p>
      <p>${movie.summary ? movie.summary.slice(0, 100) + "..." : "No description"}</p>
    `;

    moviesContainer.appendChild(card);
  });
}

getMovies();


const form = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("messageText");
const formMessage = document.getElementById("formMessage");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  let name = nameInput.value.trim();
  let email = emailInput.value.trim();
  let message = messageInput.value.trim();

  if (name === "" || email === "" || message === "") {
    showMessage("❌ Please fill all fields!", "red");
    return;
  }

  if (!email.includes("@") || !email.includes(".")) {
    showMessage("❌ Invalid email!", "red");
    return;
  }

  if (message.length < 10) {
    showMessage("❌ Message too short!", "red");
    return;
  }

  showMessage("✅ Message sent successfully!", "green");
  form.reset();
});


function showMessage(text, color) {
  formMessage.textContent = text;
  formMessage.style.color = color;
}