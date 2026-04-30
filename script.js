const envelope = document.getElementById("envelope");
const overlay = document.querySelector(".overlay");
const som = document.getElementById("som");

envelope.addEventListener("click", () => {
  som.play();

  envelope.classList.add("abrindo");
  overlay.classList.add("ativo");

  setTimeout(() => {
    window.location.href = "carta.html";
  }, 1200);
});
