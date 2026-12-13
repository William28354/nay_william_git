let formPedidos = document.getElementById("formularioPedidos");

formPedidos.addEventListener("submit", function (e) {
    e.preventDefault();

    let nombre = document.getElementById("nombrePersona").value;
    let fechaPedido = document.getElementById("fechaPedido").value;
    let anticipo = document.getElementById("anticipo").value;
    let fechaEntrega = document.getElementById("fechaEntrega").value;
    let descripcion = document.getElementById("descripcion").value;
    let estatus = document.getElementById("estatus").value;
    let mensajeError = document.getElementById("mensajeError");

    if (nombre === "" || fechaPedido === "" || anticipo === "" || fechaEntrega === "" || descripcion === "" || estatus === "") {
        mensajeError.textContent = "Por favor completa todos los campos.";
        return;
    }

    if (anticipo < 0 || fechaEntrega < fechaPedido) {
        mensajeError.textContent = "Revisa que el anticipo y las fechas sean correctos.";
        return;
    }

    mensajeError.textContent = "";

    pedidos.push({
        nombrePersona: nombre,
        fechaPedido: fechaPedido,
        anticipo: anticipo,
        fechaEntrega: fechaEntrega,
        descripcion: descripcion,
        estatus: estatus
    });

    mostrarPedidos();
    formPedidos.reset();
    document.getElementById("nombrePersona").focus();
});

let navToggle = document.getElementById("navToggle");
let navLinks = document.getElementById("navLinks");

navToggle.addEventListener("click", function (e) {
    e.preventDefault();
    navLinks.classList.toggle("mostrar");
});











//No pregunte jaja se lo pedi a gemini para un easteregg y ya 
let formContacto = document.getElementById("formContacto");
let easterEggBox = document.getElementById("easterEggBox");
let cerrarEasterEgg = document.getElementById("cerrarEasterEgg");

formContacto.addEventListener("submit", function (e) {
    e.preventDefault();

    let nombreC = document.getElementById("contactoNombre").value;
    let correoC = document.getElementById("contactoCorreo").value;
    let mensajeC = document.getElementById("contactoMensaje").value;

    // Solo activa el easter egg si llenaron los 3 campos
    if (nombreC === "" || correoC === "" || mensajeC === "") {
        alert("Llena todos los campos de contacto primero 👀");
        return;
    }

    document.getElementById("easterEggTexto").textContent =
        "¡Gracias " + nombreC + "! Recibimos tu mensaje... mentira, este formulario es de adorno 😄";

    easterEggBox.classList.add("mostrar");
    formContacto.reset();
});

cerrarEasterEgg.addEventListener("click", function () {
    easterEggBox.classList.remove("mostrar");
});