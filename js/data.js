// Leer el valor almacenado en localStorage bajo la clave "example"
document.addEventListener("DOMContentLoaded", function () {
  const span = document.getElementById("data");
  if (!span) return;

  const stored = localStorage.getItem("example");
  // Mostrar el valor (o una cadena vacía si es null)
  span.textContent = stored === null ? "" : stored;
});
