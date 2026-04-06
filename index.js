// Seleciona as imagens da sua galeria
const imgAmpliada = document.getElementById('img-ampliada');
const lightbox = document.getElementById('lightbox');
const btnFechar = document.querySelector('.fechar');
const fotosGaleria = document.querySelectorAll('.item-viagem img');

imagens.forEach(img => {
  img.onclick = () => {
    imgAmpliada.src = img.src; // Usa a imagem exata que você enviou
    lightbox.style.display = 'flex';
  };
});


// Abrir ao clicar
fotosGaleria.forEach(foto => {
  foto.addEventListener('click', () => {
    imgAmpliada.src = foto.src; // Pega o link da foto clicada
    lightbox.style.display = 'flex';
  });
});

// Fechar no botão X
btnFechar.onclick = () => lightbox.style.display = 'none';

// Fechar ao clicar fora da imagem
lightbox.onclick = (e) => {
  if (e.target !== imgAmpliada) {
    lightbox.style.display = 'none';
  }
};