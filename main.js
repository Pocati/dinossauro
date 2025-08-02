const titulo = document.querySelectorAll('h3');

titulo.forEach(titulo => {
  titulo.addEventListener('click', () => {
    const card = titulo.parentElement;
    card.classList.toggle('ativo');
  });
});