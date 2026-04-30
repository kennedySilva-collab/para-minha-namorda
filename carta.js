// texto digitando
const texto = `Já faz 4 anos que estamos na vida um do outro.

Queria dizer que sou muito grato por ter você na minha vida, por todo amor, carinho, paciência que vc me dá.
Eu amo vc incondionalmente, e quero pelo o resto da minha vida te fazer feliz, te apoiar, te cuidar, e te amar cada dia mais.
Feliz aniversário de namoro, meu amor!. Te amo muito! ❤️`;

let i = 0;
const velocidade = 40;

function digitar() {
  if (i < texto.length) {
    document.getElementById("texto").innerHTML += texto.charAt(i);
    i++;
    setTimeout(digitar, velocidade);
  }
}

digitar();

// gerar corações
const container = document.querySelector(".coracoes");

setInterval(() => {
  const coracao = document.createElement("span");
  coracao.innerHTML = "❤️";

  coracao.style.left = Math.random() * 100 + "vw";
  coracao.style.fontSize = (Math.random() * 20 + 10) + "px";

  container.appendChild(coracao);

  setTimeout(() => {
    coracao.remove();
  }, 5000);

}, 300);
