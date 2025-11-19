// Cambia la imagen y muestra un mensaje cuando se presiona el botón
function mostrarCalavera(ruta) {
  const img = document.getElementById('foto');
  const mensaje = document.getElementById('message');

  if (!img) return;

  // Cambiar la imagen
  img.src = ruta;
  img.alt = 'imgMuertos 2';

  // Mostrar/actualizar mensaje
  if (mensaje) {
    mensaje.textContent = 'Feliz Día de Muertos';
    mensaje.style.display = 'block';
  }
}
