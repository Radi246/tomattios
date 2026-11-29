// Seleciona TODOS os carrosséis da página
const todosCarrosseis = document.querySelectorAll(".carrossel");

todosCarrosseis.forEach((carrossel) => {
  
  const elemSlides = carrossel.querySelector(".slides");
  const elemBotaoLeft = carrossel.querySelector(".left");
  const elemBotaoRight = carrossel.querySelector(".right");
  const elemImagem = carrossel.querySelectorAll(".slides img");

  const tamanhoLista = elemImagem.length - 1;
  let index = 0;
  let intervalo;

  const atualizarCarrossel = () => {
    elemSlides.style.transform = `translateX(-${index * 100}%)`;
  };

  const avancarSlide = () => {
    index++;
    if (index > tamanhoLista) index = 0;
    atualizarCarrossel();
  };

  const voltarSlide = () => {
    index--;
    if (index < 0) index = tamanhoLista;
    atualizarCarrossel();
  };

  const reiniciarTempo = () => {
    clearInterval(intervalo);
    intervalo = setInterval(avancarSlide, 10000);
  };

  elemBotaoLeft.addEventListener("click", () => {
    voltarSlide();
    reiniciarTempo();
  });

  elemBotaoRight.addEventListener("click", () => {
    avancarSlide();
    reiniciarTempo();
  });

  reiniciarTempo();
});
