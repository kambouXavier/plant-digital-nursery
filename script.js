const boutonMode = document.querySelector(".bouton-mode");

// au clic : ajoute ou retire la classe mode-sombre sur la page
boutonMode.addEventListener("click", function () {
  document.body.classList.toggle("mode-sombre");

  if (document.body.classList.contains("mode-sombre")) {
    boutonMode.textContent = "Mode clair☀️";
  } else {
    boutonMode.textContent = "Mode sombre🌙";
  }
});
