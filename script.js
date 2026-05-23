function mostrarMensaje() {
    alert("Bienvenido a mi proyecto web 🚀");
}

const darkModeBtn = document.getElementById("darkModeBtn");

darkModeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
});

const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function(e) {
    e.preventDefault();

    alert("Formulario enviado correctamente ✅");

    formulario.reset();
});