let indiceActualizar = null;

// CARGAR DATOS AL INICIAR
window.onload = () => {
    configurarTipoEmpleado();
    cargarEmpleados();
};

function cargarEmpleados() {
    const empleadosRaw = JSON.parse(localStorage.getItem("empleados")) || [];
    const tabla = document.getElementById("tablaEmpleados");
    let totalNomina = 0;
    tabla.innerHTML = "";

    empleadosRaw.forEach((data, index) => {
        // Re-instanciar para usar el método hallarSueldo()
        const emp = data.tipoEmpleado === "Contrato"
            ? new Contrato(data.cc, data.nombres, data.direccion, data.email, data.telefono, data.sueldoBase, data.tipoEmpleado, data.tipoBonificacion, data.tiempoContrato)
            : new Empleado(data.cc, data.nombres, data.direccion, data.email, data.telefono, data.sueldoBase, data.tipoEmpleado, data.tipoBonificacion);
        const sueldoCalculado = emp.hallarSueldo();
        totalNomina += sueldoCalculado;

        tabla.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${emp.cc}</td>
                <td>${emp.nombres}</td>
                <td>$${sueldoCalculado.toLocaleString()}</td>
                <td>${emp.tipoEmpleado}</td>
                <td>${emp.tipoBonificacion}</td>
                <td><button class="btn btn-sm btn-warning" onclick="modoActualizar(${index})">Modificar</button></td>
                <td><button class="btn btn-sm btn-danger" onclick="eliminarEmpleado(${index})">Eliminar</button></td>
            </tr>`;
    });

    document.getElementById("totalNomina").innerText = `Total Nómina: $${totalNomina.toLocaleString()}`;
}

function configurarTipoEmpleado() {
    const tipoEmpleadoSelect = document.getElementById("tipoEmpleadoId");
    if (!tipoEmpleadoSelect) return;

    tipoEmpleadoSelect.addEventListener("change", actualizarCampoTiempoContrato);
    actualizarCampoTiempoContrato();
}

function actualizarCampoTiempoContrato() {
    const tipoEmpleado = document.getElementById("tipoEmpleadoId").value;
    const campoTiempo = document.getElementById("tiempoContratoId");

    if (tipoEmpleado === "Contrato") {
        campoTiempo.classList.remove("d-none");
    } else {
        campoTiempo.classList.add("d-none");
        campoTiempo.value = "";
    }
}

function crearEmpleado() {
    const empleados = JSON.parse(localStorage.getItem("empleados")) || [];
    const cc = document.getElementById("ccId").value;
    const nombres = document.getElementById("nombreId").value;
    const direccion = document.getElementById("direccionId").value;
    const email = document.getElementById("emailId").value;
    const telefono = document.getElementById("telefonoId").value;
    const sueldoBase = document.getElementById("sueldoId").value;
    const tipoEmpleado = document.getElementById("tipoEmpleadoId").value;
    const tipoBonificacion = document.getElementById("bonificacionId").value;
    const tiempoContrato = parseInt(document.getElementById("tiempoContratoId").value, 10) || 0;

    const nuevo = tipoEmpleado === "Contrato"
        ? new Contrato(cc, nombres, direccion, email, telefono, sueldoBase, tipoEmpleado, tipoBonificacion, tiempoContrato)
        : new Empleado(cc, nombres, direccion, email, telefono, sueldoBase, tipoEmpleado, tipoBonificacion);

    empleados.push(nuevo);
    localStorage.setItem("empleados", JSON.stringify(empleados));
    finalizarOperacion();
}

function eliminarEmpleado(indice) {
    if (confirm("¿Seguro que desea eliminar este registro?")) {
        const empleados = JSON.parse(localStorage.getItem("empleados")) || [];
        empleados.splice(indice, 1);
        localStorage.setItem("empleados", JSON.stringify(empleados));
        cargarEmpleados();
    }
}

function modoActualizar(indice) {
    indiceActualizar = indice;
    const empleados = JSON.parse(localStorage.getItem("empleados"));
    const emp = empleados[indice];

    document.getElementById("tituloModal").innerText = "Actualizar Empleado";
    document.getElementById("btnAgregar").style.display = "none";
    document.getElementById("btnActualizar").style.display = "inline-block";

    // Cargar valores al form
    document.getElementById("ccId").value = emp.cc;
    document.getElementById("nombreId").value = emp.nombres;
    document.getElementById("sueldoId").value = emp.sueldoBase;
    document.getElementById("tipoEmpleadoId").value = emp.tipoEmpleado;
    document.getElementById("bonificacionId").value = emp.tipoBonificacion;
    document.getElementById("tiempoContratoId").value = emp.tiempoContrato || "";
    actualizarCampoTiempoContrato();

    const modal = new bootstrap.Modal(document.getElementById('empleadoModal'));
    modal.show();
}

function guardarActualizacion() {
    const empleados = JSON.parse(localStorage.getItem("empleados"));

    empleados[indiceActualizar].cc = document.getElementById("ccId").value;
    empleados[indiceActualizar].nombres = document.getElementById("nombreId").value;
    empleados[indiceActualizar].sueldoBase = document.getElementById("sueldoId").value;
    empleados[indiceActualizar].tipoEmpleado = document.getElementById("tipoEmpleadoId").value;
    empleados[indiceActualizar].tipoBonificacion = document.getElementById("bonificacionId").value;
    empleados[indiceActualizar].tiempoContrato = parseInt(document.getElementById("tiempoContratoId").value, 10) || 0;

    localStorage.setItem("empleados", JSON.stringify(empleados));
    finalizarOperacion();
}

function modoAgregar() {
    document.getElementById("formEmpleado").reset();
    document.getElementById("tituloModal").innerText = "Agregar Empleado";
    document.getElementById("btnAgregar").style.display = "inline-block";
    document.getElementById("btnActualizar").style.display = "none";
    actualizarCampoTiempoContrato();
}

function finalizarOperacion() {
    const modalElement = document.getElementById('empleadoModal');
    const modal = bootstrap.Modal.getInstance(modalElement);
    if(modal) modal.hide();
    cargarEmpleados();
}