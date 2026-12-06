// Reseñas: agrega la reseña a la lista (solo en la página, no se guarda)
(function () {
  var lista = document.getElementById('listaResenas');
  var form = document.getElementById('formResena');
  var mensaje = document.getElementById('mensaje');
  var btnGoogle = document.getElementById('btnGoogle');
  var btnDejanos = document.getElementById('btnDejanos');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var nombre = document.getElementById('nombre').value.trim();
    var estrellas = parseInt(document.getElementById('estrellas').value, 10);
    var comentario = document.getElementById('comentario').value.trim();

    if (!nombre || !estrellas || !comentario) {
      mensaje.textContent = 'Completa tu nombre, las estrellas y tu comentario.';
      return;
    }

    var card = document.createElement('div');
    card.className = 'resena-card card new';

    var avatar = document.createElement('div');
    avatar.className = 'resena-avatar';
    avatar.innerHTML = '<svg width="28" height="28" viewBox="0 0 14 14"><circle cx="7" cy="5" r="3" fill="#8b6340"/><path d="M1 13c0-3.5 2.5-5 6-5s6 1.5 6 5z" fill="#8b6340"/></svg>';

    var stars = document.createElement('span');
    stars.className = 'stars';
    stars.textContent = '★'.repeat(estrellas) + '☆'.repeat(5 - estrellas);

    var texto = document.createElement('p');
    texto.className = 'resena-comment';
    texto.textContent = comentario;

    var autor = document.createElement('p');
    autor.className = 'resena-name';
    autor.textContent = nombre;

    card.appendChild(avatar);
    card.appendChild(stars);
    card.appendChild(texto);
    card.appendChild(autor);
    lista.insertBefore(card, lista.firstChild);

    form.reset();
    mensaje.textContent = '¡Gracias por tu reseña!';
  });

  btnGoogle.addEventListener('click', function () {
    window.open('https://g.page/r/review', '_blank');
  });

  btnDejanos.addEventListener('click', function () {
    document.getElementById('deja-resena').scrollIntoView({ behavior: 'smooth' });
    document.getElementById('nombre').focus();
  });
})();
