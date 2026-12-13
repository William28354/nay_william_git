let pedidos = [
    {
        nombrePersona: "Juan Pérez",
        fechaPedido: "2026-12-01",
        anticipo: 500,
        fechaEntrega: "2026-12-15",
        descripcion: "Sesión de fotos de mascota",
        estatus: "Pendiente"
    },
    {
        nombrePersona: "María López",
        fechaPedido: "2026-12-05",
        anticipo: 300,
        fechaEntrega: "2026-12-10",
        descripcion: "Fotografía familiar",
        estatus: "Hecho"
    },
    {
        nombrePersona: "Carlos Gómez",
        fechaPedido: "2026-12-08",
        anticipo: 1000,
        fechaEntrega: "2026-12-20",
        descripcion: "Fotos de graduación",
        estatus: "Pendiente"
    }
];

function mostrarPedidos() {
    let tabla = document.getElementById("tablaPedidos");
    tabla.innerHTML = "";

    for (let i = 0; i < pedidos.length; i++) {
        let p = pedidos[i];

        let fila = document.createElement("tr");

        let tdNombre = document.createElement("td");
        let tdFechaPedido = document.createElement("td");
        let tdAnticipo = document.createElement("td");
        let tdFechaEntrega = document.createElement("td");
        let tdDescripcion = document.createElement("td");
        let tdEstatus = document.createElement("td");
        let tdAcciones = document.createElement("td");

        tdNombre.textContent = p.nombrePersona;
        tdFechaPedido.textContent = p.fechaPedido;
        tdAnticipo.textContent = "$" + p.anticipo;
        tdFechaEntrega.textContent = p.fechaEntrega;
        tdDescripcion.textContent = p.descripcion;
        tdEstatus.textContent = p.estatus;

        if (p.estatus === "Hecho") tdEstatus.className = "estatus-hecho";
        else if (p.estatus === "En proceso") tdEstatus.className = "estatus-proceso";
        else tdEstatus.className = "estatus-pendiente";

        let select = document.createElement("select");
        select.className = "select-estatus";
        let opciones = ["Pendiente", "En proceso", "Hecho"];

        for (let j = 0; j < opciones.length; j++) {
            let opt = document.createElement("option");
            opt.value = opciones[j];
            opt.textContent = opciones[j];
            if (p.estatus === opciones[j]) {
                opt.selected = true;
            }
            select.appendChild(opt);
        }

        select.onchange = function () {
            pedidos[i].estatus = select.value;
            mostrarPedidos();
        };

        let btnBorrar = document.createElement("button");
        btnBorrar.type = "button";
        btnBorrar.textContent = "Borrar";
        btnBorrar.className = "btn-accion btn-borrar";
        btnBorrar.onclick = function () {
            pedidos.splice(i, 1);
            mostrarPedidos();
        };

        tdAcciones.className = "celda-acciones";
        tdAcciones.appendChild(select);
        tdAcciones.appendChild(btnBorrar);

        fila.appendChild(tdNombre);
        fila.appendChild(tdFechaPedido);
        fila.appendChild(tdAnticipo);
        fila.appendChild(tdFechaEntrega);
        fila.appendChild(tdDescripcion);
        fila.appendChild(tdEstatus);
        fila.appendChild(tdAcciones);

        tabla.appendChild(fila);
    }
}

mostrarPedidos();