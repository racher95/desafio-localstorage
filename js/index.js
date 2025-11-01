// Guardar el valor del input en localStorage bajo la clave "example"
document.addEventListener("DOMContentLoaded", function () {
  const input = document.getElementById("inputText");
  const button = document.getElementById("buttonText");

  if (!input || !button) return;

  button.addEventListener("click", function () {
    const value = input.value;
    // almacenar siempre como string
    localStorage.setItem("example", String(value));
    // opcional: dejar el input como estaba o limpiar
    // input.value = '';
  });
});
