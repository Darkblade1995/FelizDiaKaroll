function scrollToLetter(){

document.getElementById("letter").scrollIntoView({
behavior:"smooth"
})

}




function updateTimer() {
  const startDate = new Date("2023-12-01"); // fecha en que se conocieron
  const now = new Date();
  const diff = now - startDate; // diferencia en milisegundos

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  document.getElementById("timer").innerHTML =
    `${days} días, ${hours}h ${minutes}m ${seconds}s`;

  requestAnimationFrame(updateTimer); // animación suave
}

updateTimer();

