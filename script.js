const jogos = [
  { nome: "God of War",        img: "god.jpg" },
  { nome: "The Last of Us",    img: "the.png" },
  { nome: "Spider-Man",        img: "spider.jpg" },
  { nome: "Horizon Zero Dawn", img: "zero.jpg" },
  { nome: "Ghost of Tsushima", img: "ghost.jpg" },
  { nome: "Uncharted 4",       img: "four.png" },
  { nome: "Red Dead 2",        img: "red.jpg" },
  { nome: "The Witcher 3",     img: "tw3.png" },
];

let primeiraCarta = null;
let segundaCarta = null;
let travado = true;
let timer = null;
let segundos = 0;
let jogadas = 0;
let paresAcertos = 0;

function iniciarJogo() {
  const grid = document.getElementById("grid");
  grid.innerHTML = ""; 
  
  primeiraCarta = null; segundaCarta = null;
  travado = true; segundos = 0; jogadas = 0; paresAcertos = 0;
  clearInterval(timer);
  atualizarHUD();

  const statusEl = document.getElementById("status");
  statusEl.innerText = "Memorize as cartas...";
  statusEl.style.animationPlayState = "running";

  let cartas = [...jogos, ...jogos].map((jogo, index) => ({
    ...jogo,
    par: index % jogos.length 
  }));
  cartas.sort(() => Math.random() - 0.5);

  cartas.forEach(carta => {
    const card = document.createElement("div");
    card.classList.add("card", "flip");
    card.dataset.par = carta.par;

    card.innerHTML = `
      <div class="card-inner">
        <div class="face front"><span class="front-icon">🎮</span></div>
        <div class="face back"><img src="${carta.img}" alt="${carta.nome}" loading="lazy"></div>
      </div>
    `;

    grid.appendChild(card);
    card.addEventListener("click", () => clicarCarta(card));
  });

  setTimeout(() => {
    document.querySelectorAll(".card").forEach(c => c.classList.remove("flip"));
    travado = false;
    statusEl.innerText = "Encontre os pares!";
    statusEl.style.animationPlayState = "paused";
    statusEl.style.opacity = "1";

    timer = setInterval(() => {
      segundos++;
      document.getElementById("hud-tempo").innerText = segundos + "s";
    }, 1000);
  }, 3000);
}

function clicarCarta(card) {
  if (travado || card.classList.contains("flip")) return;
  card.classList.add("flip");

  if (!primeiraCarta) {
    primeiraCarta = card; 
  } else {
    segundaCarta = card;  
    travado = true;      
    jogadas++;
    document.getElementById("hud-jogadas").innerText = jogadas;

    
    if (primeiraCarta.dataset.par === segundaCarta.dataset.par) {
      primeiraCarta.classList.add("matched");
      segundaCarta.classList.add("matched");
      paresAcertos++;
      document.getElementById("hud-pares").innerText = paresAcertos + " / 8";
      
      primeiraCarta = null; segundaCarta = null; travado = false;
      
      if (paresAcertos === 8) setTimeout(mostrarVitoria, 400);
    } else {
      setTimeout(() => {
        primeiraCarta.classList.remove("flip");
        segundaCarta.classList.remove("flip");
        primeiraCarta = null; segundaCarta = null; travado = false;
      }, 900);
    }
  }
}

function atualizarHUD() {
  document.getElementById("hud-tempo").innerText = "0s";
  document.getElementById("hud-jogadas").innerText = "0";
  document.getElementById("hud-pares").innerText = "0 / 8";
}

function mostrarVitoria() {
  clearInterval(timer);
  const stars = jogadas <= 12 ? "★★★" : jogadas <= 20 ? "★★☆" : "★☆☆";
  document.getElementById("win-stars").innerText = stars;
  document.getElementById("win-stats").innerHTML = `Tempo: <strong>${segundos}s</strong> &nbsp;|&nbsp; Jogadas: <strong>${jogadas}</strong>`;
  document.getElementById("win-overlay").classList.add("show");
}

function reiniciar() {
  document.getElementById("win-overlay").classList.remove("show");
  iniciarJogo();
}

window.onload = iniciarJogo;